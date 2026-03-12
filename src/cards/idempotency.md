# Idempotency

An operation is **idempotent** if performing it multiple times has the same effect as performing it once.

## Why It Matters

In distributed systems, retries are inevitable (timeouts, network failures, crashes). Without idempotency, retrying a payment request could charge a user twice.

## HTTP Methods & Idempotency

| Method | Idempotent? | Safe? | Notes |
|--------|------------|-------|-------|
| GET | Yes | Yes | Read-only |
| PUT | Yes | No | Full replacement — same result each time |
| DELETE | Yes | No | Deleting already-deleted resource = no change |
| POST | **No** | No | Creating resource twice = two resources |
| PATCH | Depends | No | Can be, but not guaranteed |

**POST is the problematic one** — most payment, order, and mutation endpoints are POST.

## Idempotency Keys

The standard pattern for making non-idempotent operations safe:

1. Client generates a **unique ID** (UUID) per operation
2. Sends it with the request: `Idempotency-Key: abc-123`
3. Server checks if it's seen this key before:
   - **New key**: Process request, store key + result
   - **Seen key**: Return stored result (don't reprocess)
4. Keys expire after **24-72 hours**

Used by: **Stripe**, AWS, Square, and most payment APIs.

## Implementation

```
Request → Check idempotency key in store (Redis/DB)
              ├── Key exists → Return cached response
              └── Key is new → Process request
                                   ├── Store key + response
                                   └── Return response
```

## At-Least-Once + Idempotency = Effectively Exactly-Once

True exactly-once delivery is nearly impossible in distributed systems. The practical approach:
1. Deliver messages **at-least-once** (retry on failure)
2. Make processing **idempotent** (safe to retry)
3. Result: The **effect** is exactly-once

## Common Patterns

- **Database unique constraint**: Insert with unique key; duplicate insert fails safely
- **Conditional updates**: `UPDATE ... WHERE version = X` (optimistic locking)
- **Deduplication table**: Store processed request IDs
- **Outbox pattern**: Write event + business data in one transaction
