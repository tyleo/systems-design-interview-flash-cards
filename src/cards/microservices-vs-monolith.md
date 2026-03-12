# Microservices vs Monolith

Two architectural approaches with a fundamental trade-off: simplicity vs. independent scalability.

## Monolith

Single deployable unit containing all application functionality.

**Pros:**
- Simple to develop, test, deploy, and debug
- No network latency between modules (in-process calls)
- Single database — JOINs and transactions are easy
- No need for service discovery, API gateways, distributed tracing

**Cons:**
- Must scale entire application together
- Single failure can take down everything
- Large codebase becomes harder to maintain over time
- Deployments require full redeploy (slow CI/CD)
- Technology lock-in (one language/framework)

## Microservices

Application split into small, independently deployable services.

**Pros:**
- Independent scaling (scale only what needs it)
- Fault isolation (one service failing doesn't crash all)
- Team autonomy (small teams own services end-to-end)
- Technology flexibility (different languages per service)
- Independent deployments (faster CI/CD)

**Cons:**
- Distributed systems complexity (network failures, latency)
- Requires: service discovery, API gateway, distributed tracing, circuit breakers
- Data consistency is hard (no cross-service transactions easily)
- Operational overhead (many services to monitor, deploy, debug)
- Testing is harder (integration tests across services)

## Key Patterns for Microservices

- **API Gateway**: Single entry point routing to services
- **Service Discovery**: Find service instances dynamically (Consul, Eureka)
- **Circuit Breaker**: Prevent cascade failures (Hystrix pattern)
- **Saga Pattern**: Manage distributed transactions via compensating actions
- **Event-Driven**: Services communicate via events (Kafka, SQS)

## Interview Tip

Don't default to microservices. Start with a monolith, explain when you'd break it apart. Interviewers value nuanced trade-off discussion over buzzword adoption.
