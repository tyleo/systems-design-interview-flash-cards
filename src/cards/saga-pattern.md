# Saga Pattern

Pattern for managing distributed transactions across multiple microservices without a global ACID transaction.

## The Problem

In a monolith, a single database transaction can span multiple operations (debit account + credit account). In microservices, each service has its own database — no cross-service transactions. How do you maintain consistency?

## How It Works

A saga is a sequence of **local transactions**, each in its own service. If one step fails, **compensating transactions** undo previous steps.

```
Order Saga:
  1. Order Service:    Create order (PENDING)
  2. Payment Service:  Charge payment
  3. Inventory Service: Reserve stock
  4. Shipping Service:  Schedule delivery
  5. Order Service:    Confirm order (CONFIRMED)

If Step 3 fails:
  Compensate 2: Refund payment
  Compensate 1: Cancel order
```

## Coordination Styles

| Style | How It Works | Pros | Cons |
|-------|-------------|------|------|
| **Choreography** | Each service emits events, next service reacts | Loose coupling, simple for small sagas | Hard to track, no central view, complex for many steps |
| **Orchestration** | Central orchestrator directs each step | Clear flow, easier to monitor/debug | Orchestrator is a SPOF, tighter coupling |

### Choreography (Event-Driven)

```
Order Created → (Payment listens) → Payment Charged → (Inventory listens) → Stock Reserved → ...
                                   ↓ (failure)
                              Payment Failed → (Order listens) → Order Cancelled
```

### Orchestration (Central Coordinator)

```
Saga Orchestrator:
  → Tell Payment: "charge"
  ← Payment: "success"
  → Tell Inventory: "reserve"
  ← Inventory: "failed"
  → Tell Payment: "refund" (compensate)
  → Tell Order: "cancel" (compensate)
```

## Compensating Transactions

Every forward action must have a defined compensating action:

| Forward Action | Compensating Action |
|---------------|-------------------|
| Create order | Cancel order |
| Charge payment | Refund payment |
| Reserve inventory | Release inventory |
| Send email | Send cancellation email |

**Not all actions are perfectly reversible** — some are best-effort (e.g., you can't "unsend" a notification, but you can send a correction).

## Saga vs 2PC (Two-Phase Commit)

| | Saga | 2PC |
|---|------|-----|
| **Consistency** | Eventual | Strong (atomic) |
| **Availability** | High — no global lock | Low — coordinator blocks |
| **Performance** | Good — local transactions | Poor — global locking |
| **Complexity** | Compensating logic | Simpler semantics |
| **Use case** | Microservices | Single database or tightly coupled systems |

## Implementation Tips

- **Idempotency**: Every step and compensation must be idempotent (safe to retry)
- **Timeout handling**: Set timeouts for each step; trigger compensation if exceeded
- **Saga log**: Record each step's status for debugging and recovery
- **Dead letter queue**: Failed compensations go to DLQ for manual resolution

## Interview Tip

Sagas come up in any e-commerce, booking, or payment system design. Know the difference between choreography (events) and orchestration (coordinator). Always mention: compensating transactions must be idempotent, and some steps may need manual intervention if compensation fails.
