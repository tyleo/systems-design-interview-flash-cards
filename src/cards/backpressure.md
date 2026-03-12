# Backpressure

Flow control where a system signals upstream to slow down when it can't keep up. Prevents resource exhaustion and cascading failures.

## Strategies

| Strategy | How It Works | Trade-off |
|----------|-------------|-----------|
| **Drop** | Discard excess messages | Data loss, system stays stable |
| **Buffer** | Queue messages, process later | Works for bursts, not sustained overload |
| **Throttle** | Reject with 429/503 | Upstream handles retry/backoff |
| **Scale** | Auto-scale consumers | Handles sustained load, spin-up delay |
| **Load shed** | Drop low-priority, keep critical | Graceful degradation |

## Where Backpressure Appears

- **TCP**: Receiver advertises window size, sender stops when full
- **Kafka**: Consumer controls pull rate (inherent backpressure)
- **RabbitMQ**: Consumer prefetch count limits unacked messages
- **HTTP APIs**: Rate limiting (429), connection limits, circuit breakers
- **Databases**: Connection pool full → reject new queries

## Load Shedding (Selective Backpressure)

| Priority | Example | Under Load |
|----------|---------|------------|
| **Critical** | Payment processing | Always serve |
| **High** | User requests | Serve if capacity |
| **Low** | Analytics, logging | Shed first |
| **Background** | Reports, cleanup | Pause entirely |

## Design Guidelines

- **Detect early**: Monitor queue depth, latency percentiles, error rates
- **Signal clearly**: HTTP 429/503 with `Retry-After` header
- **Degrade gracefully**: Return cached/partial results instead of errors
- **Push-based systems need explicit backpressure**; pull-based have it naturally

## Interview Tip

Mention backpressure for any producer-consumer system. Key insight: unbounded queues are a code smell — every queue needs a strategy for when it fills up. Know push-based (need explicit backpressure) vs pull-based (Kafka, inherent).
