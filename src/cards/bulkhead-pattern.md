# Bulkhead Pattern

Resilience pattern that isolates components so a failure in one doesn't exhaust resources shared by others. Named after ship bulkheads that contain flooding to one compartment.

## The Problem

A single slow dependency can consume all threads/connections in a shared pool, starving unrelated requests:

```
Without bulkhead:
  Shared thread pool (100 threads)
  → Service A (slow) consumes 95 threads waiting on timeouts
  → Service B, C (healthy) can't get threads → entire system fails

With bulkhead:
  Service A pool (30 threads) → Service A slow, 30 threads stuck. Contained.
  Service B pool (40 threads) → Service B healthy, unaffected.
  Service C pool (30 threads) → Service C healthy, unaffected.
```

## Types of Bulkheads

| Type | How It Works | Use Case |
|------|-------------|----------|
| **Thread pool isolation** | Separate thread pool per dependency | JVM-based services (Hystrix, Resilience4j) |
| **Semaphore isolation** | Limit concurrent calls per dependency (no separate threads) | Lower overhead, same thread |
| **Connection pool isolation** | Separate DB/HTTP connection pools per service | Database connections, HTTP clients |
| **Process isolation** | Separate processes or containers per workload | Strongest isolation, highest overhead |

## Common Applications

### 1. HTTP Client Pools
```
API Gateway:
  → Payment Service: max 50 connections
  → User Service: max 100 connections
  → Recommendation Service: max 30 connections (non-critical, lowest allocation)
```

### 2. Database Connection Pools
```
Application:
  → Critical queries pool: 20 connections (checkout, payment)
  → Analytics queries pool: 10 connections (reports, dashboards)
  → Background jobs pool: 5 connections (email, cleanup)
```

### 3. Kubernetes Resource Limits
```yaml
# Pod-level bulkhead via resource limits
resources:
  requests:
    cpu: "500m"
    memory: "512Mi"
  limits:
    cpu: "1000m"
    memory: "1Gi"
```

## Bulkhead + Circuit Breaker

These patterns complement each other:

1. **Bulkhead** limits how many resources a failing dependency can consume
2. **Circuit breaker** stops sending requests to the failing dependency entirely
3. Together: bulkhead contains damage while circuit breaker detects and stops the problem

## Sizing Guidelines

- Allocate pools based on expected throughput + headroom
- Critical services get larger pools
- Non-critical services get smaller pools with aggressive timeouts
- Monitor pool utilization — full pools indicate a problem

## Interview Tip

Mention bulkheads when discussing failure isolation in microservices. The key insight is **resource isolation** — a slow or failing dependency should never be able to consume resources needed by healthy parts of the system. Pair with circuit breaker for a complete resilience story.
