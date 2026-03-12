# Design: Notification System

Designing a system that sends push, email, and SMS notifications at scale.

## Requirements

- **Functional**: Push/email/SMS, user preferences, templating, scheduling, delivery tracking
- **Non-functional**: At-least-once delivery, <30s soft real-time, dedup, rate limiting
- **Scale**: ~1B notifications/day

## Architecture

Trigger → Notification Service (validate, template, enrich) → Priority Queue (Kafka) → Workers → Push/Email/SMS → Delivery Tracking

## Key Components

**User Preferences**: PostgreSQL + Redis cache. Per-channel opt-in/out, quiet hours, frequency caps.

**Priority Queuing**: Separate Kafka topics by priority (`critical`, `high`, `low`). Workers consume critical first.

**Delivery Workers**:

| Channel | Provider | Considerations |
|---------|----------|---------------|
| **Push** | APNs, FCM | Device tokens go stale; handle refresh |
| **Email** | SES, SendGrid | Bounce handling, spam score, IP warm-up |
| **SMS** | Twilio, SNS | Cost per message, carrier rate limits |

**Rate Limiting**: Per-user (prevent spam), per-provider (respect API limits), global (protect system).

## Reliability

- **At-least-once**: Commit Kafka offset only after confirmed delivery
- **Deduplication**: Idempotency key per notification
- **Retry**: Exponential backoff on provider failures
- **Dead letter queue**: Failed after max retries → DLQ for manual review
- **Circuit breaker**: Stop sending to downed providers

## Interview Tip

Core challenge is reliability at scale. Show: priority queuing, per-channel delivery semantics, rate limiting at multiple levels, and idempotent delivery. Third-party providers (APNs, SES) are the biggest source of failures.
