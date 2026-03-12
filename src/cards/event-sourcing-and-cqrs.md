# Event Sourcing & CQRS

Two advanced patterns often used together in event-driven systems.

## Event Sourcing

Store **every state change as an event**, not just current state.

- Rebuild state by replaying events from the beginning
- Full audit trail and time-travel debugging
- Append-only event store (never modify or delete events)
- Used by: Financial systems, collaborative tools

### Example

Instead of storing `balance: $500`, store:
- AccountCreated($0) → Deposited($1000) → Withdrew($300) → Deposited($100) → Withdrew($300)

## CQRS (Command Query Responsibility Segregation)

Separate **write model** (commands) from **read model** (queries).

- **Write side**: Append events to event store
- **Read side**: Materialized views optimized for queries
- Read and write models can scale independently
- Often combined with event sourcing

## Trade-offs

| Benefit | Challenge |
|---------|-----------|
| Optimized read and write paths independently | Increased system complexity |
| Full audit trail (event sourcing) | Eventual consistency between read/write models |
| Time-travel debugging | Harder to reason about and test |
| Scale reads and writes separately | Requires careful event schema design |
