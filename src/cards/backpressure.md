# Backpressure

Flow control mechanism where a system signals upstream to slow down when it can't keep up with incoming load. Prevents resource exhaustion and cascading failures.

## The Problem

```
Without backpressure:
  Producer (1000 msg/s) → Consumer (500 msg/s) → Queue grows unbounded → OOM → Crash

With backpressure:
  Producer (1000 msg/s) → Consumer signals "slow down" → Producer throttles to 500 msg/s
```

## Backpressure Strategies

| Strategy | How It Works | Trade-off |
|----------|-------------|-----------|
| **Drop** | Discard excess messages | Data loss, but system stays stable (metrics, logging) |
| **Buffer** | Queue messages, process later | Works for bursts, fails for sustained overload |
| **Throttle** | Reject new requests with 429/503 | Upstream handles retry/backoff |
| **Scale** | Auto-scale consumers | Handles sustained load, has spin-up delay |
| **Sample** | Process 1-in-N messages | Useful for monitoring/analytics |
| **Load shed** | Drop low-priority work, keep critical | Graceful degradation |

## Where Backpressure Appears

### 1. TCP Flow Control
- Receiver advertises **window size** (how much data it can accept)
- Sender stops when window is full — built into TCP protocol
- The original backpressure mechanism

### 2. Message Queues
- **Kafka**: Consumer controls pull rate (inherent backpressure)
- **SQS**: Visibility timeout prevents consumer overload
- **RabbitMQ**: Consumer prefetch count limits unacked messages

### 3. Stream Processing
- **Reactive Streams** (Java): `Subscriber.request(N)` — pull-based
- **Flink**: Buffers fill up → upstream operators slow down automatically
- **Node.js Streams**: `pipe()` handles backpressure via `drain` events

### 4. HTTP APIs
- **Rate limiting**: Server returns `429 Too Many Requests`
- **Load balancer**: Connection limits, queue depth triggers
- **Circuit breaker**: Open circuit = ultimate backpressure signal

### 5. Database
- Connection pool full → reject new queries
- Replication lag → slow down writes to primary

## Load Shedding (Selective Backpressure)

When overloaded, shed low-value work to protect high-value work:

| Priority | Example | Under Load |
|----------|---------|------------|
| **Critical** | Payment processing | Always serve |
| **High** | User requests | Serve if capacity |
| **Low** | Analytics, logging | Shed first |
| **Background** | Reports, cleanup | Pause entirely |

## Design Guidelines

- **Detect early**: Monitor queue depth, latency percentiles, error rates
- **Signal clearly**: Use HTTP 429/503 with `Retry-After` header
- **Degrade gracefully**: Return cached/partial results instead of errors
- **Size buffers carefully**: Too small = unnecessary drops, too large = hidden latency
- **Push-based systems need explicit backpressure**; pull-based systems have it naturally

## Interview Tip

Mention backpressure whenever you're designing a system with producer-consumer dynamics. The key insight: unbounded queues are a code smell — every queue needs a strategy for when it fills up. Know the difference between push-based systems (need explicit backpressure) and pull-based systems (Kafka consumer, inherent backpressure).
