# Circuit Breaker Pattern

Resilience pattern that prevents cascading failures by stopping requests to a failing service.

## The Problem

When Service A depends on Service B, and B goes down:
- Without circuit breaker: A keeps sending requests → threads pile up waiting for timeouts → A becomes unresponsive → cascading failure
- With circuit breaker: A detects B is down → stops sending requests → fails fast → A stays healthy

## States

```
        success          failure threshold           success (probe)
          ↓                    ↓                          ↓
┌──────────────┐     ┌──────────────┐     ┌──────────────────────┐
│    CLOSED    │ ──→ │     OPEN     │ ──→ │     HALF-OPEN        │
│ (normal flow)│     │ (fail fast)  │     │ (test with 1 request)│
└──────────────┘     └──────────────┘     └──────────────────────┘
       ↑                                          │
       └──────────── success ─────────────────────┘
                          │
       ┌─────────── failure ──────────────────────┐
       ↓                                          │
  Back to OPEN ←──────────────────────────────────┘
```

| State | Behavior |
|-------|----------|
| **Closed** | Requests flow normally. Track failure count/rate. |
| **Open** | All requests fail immediately (no network call). Return fallback or error. |
| **Half-Open** | After timeout, allow one probe request through. Success → Close. Failure → re-Open. |

## Configuration Parameters

| Parameter | Typical Value | Purpose |
|-----------|--------------|---------|
| **Failure threshold** | 5 failures or 50% error rate | When to trip (open) the circuit |
| **Monitoring window** | 10-60 seconds | Time window for counting failures |
| **Reset timeout** | 30-60 seconds | How long to stay open before trying half-open |
| **Success threshold** | 3 consecutive | How many successes in half-open to close |

## Fallback Strategies

When circuit is open, you need a fallback:

- **Cached response**: Return stale data from cache
- **Default value**: Return a sensible default
- **Degraded response**: Return partial data (e.g., feed without recommendations)
- **Queue for retry**: Accept the request, process later
- **Error with context**: Return clear error message to client

## Implementations

| Library | Language | Notes |
|---------|----------|-------|
| **Resilience4j** | Java | Modern, lightweight, functional |
| **Hystrix** | Java | Netflix (deprecated, but foundational) |
| **Polly** | .NET | Policy-based resilience |
| **Istio** | Service mesh | Infrastructure-level, no code changes |

## Circuit Breaker vs Retry

| Retry | Circuit Breaker |
|-------|----------------|
| Handles transient failures | Handles prolonged outages |
| Tries again after short delay | Stops trying entirely |
| Per-request decision | Per-service decision |

**Use both together**: Retry for transient errors, circuit breaker trips after repeated retries fail.

## Interview Tip

Always mention circuit breakers when discussing microservice communication. The key insight is **failing fast** — it's better to return an error in 1ms than wait 30s for a timeout. Discuss fallback strategies and how circuit breakers prevent one failing service from taking down the entire system.
