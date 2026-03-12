# Circuit Breaker Pattern

Resilience pattern that prevents cascading failures by stopping requests to a failing service.

## The Problem

Service A depends on B. B goes down → A keeps sending requests → threads pile up on timeouts → A becomes unresponsive → cascade. Circuit breaker: detect B is down → stop sending → fail fast → A stays healthy.

## States

| State | Behavior |
|-------|----------|
| **Closed** | Requests flow normally. Track failure count/rate. |
| **Open** | All requests fail immediately (no network call). Return fallback. |
| **Half-Open** | After timeout, allow one probe request. Success → Close. Failure → re-Open. |

## Configuration

| Parameter | Typical Value | Purpose |
|-----------|--------------|---------|
| **Failure threshold** | 5 failures or 50% error rate | When to open |
| **Monitoring window** | 10-60 seconds | Time window for counting failures |
| **Reset timeout** | 30-60 seconds | How long open before half-open |
| **Success threshold** | 3 consecutive | Successes in half-open to close |

## Fallback Strategies

- **Cached response**: Return stale data from cache
- **Default value**: Return a sensible default
- **Degraded response**: Return partial data (e.g., feed without recommendations)
- **Queue for retry**: Accept the request, process later

## Circuit Breaker vs Retry

| Retry | Circuit Breaker |
|-------|----------------|
| Handles transient failures | Handles prolonged outages |
| Tries again after short delay | Stops trying entirely |
| Per-request decision | Per-service decision |

**Use both together**: Retry for transient errors, circuit breaker trips after repeated retries fail.

## Interview Tip

Always mention circuit breakers for microservice communication. Key insight: **failing fast** — better to return an error in 1ms than wait 30s for a timeout. Discuss fallback strategies and how it prevents one failing service from taking down everything.
