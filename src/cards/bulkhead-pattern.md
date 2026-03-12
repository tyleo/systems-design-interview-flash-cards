# Bulkhead Pattern

Resilience pattern that isolates components so a failure in one doesn't exhaust shared resources. Named after ship bulkheads that contain flooding.

## The Problem

A single slow dependency can consume all threads/connections in a shared pool, starving healthy services. Bulkheads give each dependency its own resource pool — a slow service only exhausts its own allocation.

## Types of Bulkheads

| Type | How It Works | Use Case |
|------|-------------|----------|
| **Thread pool isolation** | Separate thread pool per dependency | JVM services (Resilience4j) |
| **Semaphore isolation** | Limit concurrent calls per dependency | Lower overhead, same thread |
| **Connection pool isolation** | Separate DB/HTTP connection pools per service | Database/HTTP clients |
| **Process isolation** | Separate processes or containers | Strongest isolation |

## Common Applications

- **HTTP clients**: Payment service: max 50 conns, User service: max 100, Recommendations: max 30 (non-critical)
- **DB connections**: Critical queries: 20 conns, Analytics: 10, Background jobs: 5
- **K8s resource limits**: CPU/memory requests and limits per pod

## Bulkhead + Circuit Breaker

These patterns complement each other:
1. **Bulkhead** limits how many resources a failing dependency can consume
2. **Circuit breaker** stops sending requests to the failing dependency entirely

## Sizing Guidelines

- Allocate pools based on expected throughput + headroom
- Critical services get larger pools
- Non-critical services get smaller pools with aggressive timeouts
- Monitor pool utilization — full pools indicate a problem

## Interview Tip

Mention bulkheads for failure isolation in microservices. Key insight: **resource isolation** — a slow dependency should never consume resources needed by healthy parts. Pair with circuit breaker for a complete resilience story.
