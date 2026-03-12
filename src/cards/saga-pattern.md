# Saga Pattern

Pattern for managing distributed transactions across multiple microservices without a global ACID transaction.

## The Problem

In microservices, each service has its own database — no cross-service transactions. A saga is a sequence of **local transactions** with **compensating transactions** to undo on failure.

## Coordination Styles

| Style | How It Works | Pros | Cons |
|-------|-------------|------|------|
| **Choreography** | Each service emits events, next service reacts | Loose coupling, simple | Hard to track, no central view |
| **Orchestration** | Central orchestrator directs each step | Clear flow, easy to monitor | Orchestrator is SPOF, tighter coupling |

## Compensating Transactions

| Forward Action | Compensating Action |
|---------------|-------------------|
| Create order | Cancel order |
| Charge payment | Refund payment |
| Reserve inventory | Release inventory |

**Not all actions are perfectly reversible** — some are best-effort (e.g., can't unsend a notification).

## Saga vs 2PC

| | Saga | 2PC |
|---|------|-----|
| **Consistency** | Eventual | Strong (atomic) |
| **Availability** | High — no global lock | Low — coordinator blocks |
| **Performance** | Good — local transactions | Poor — global locking |
| **Use case** | Microservices | Single DB or tightly coupled systems |

## Implementation Tips

- **Idempotency**: Every step and compensation must be idempotent
- **Timeout handling**: Trigger compensation if step exceeds timeout
- **Saga log**: Record each step's status for debugging and recovery
- **Dead letter queue**: Failed compensations → DLQ for manual resolution

## Interview Tip

Sagas come up in any e-commerce, booking, or payment system design. Know choreography (events) vs orchestration (coordinator). Compensating transactions must be idempotent, and some steps may need manual intervention if compensation fails.
