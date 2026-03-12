# Design: Notification System

Designing a system that sends push, email, and SMS notifications at scale with reliability and user preferences.

## Requirements

- **Functional**: Send push/email/SMS, user preferences (opt-in/out per channel), templating, scheduling, tracking (delivered/opened)
- **Non-functional**: At-least-once delivery (no lost notifications), soft real-time (<30s), deduplication, rate limiting
- **Scale**: ~1B notifications/day across all channels

## Architecture

```
Trigger Source → Notification Service → Priority Queue (Kafka) → Workers → Delivery
   (API/Event)        (validate,             ↓                    ↓
                    template, enrich)    Rate Limiter        Push / Email / SMS
                                                                  ↓
                                                          Delivery Tracking
```

## Key Components

### Notification Service (API Layer)
- Receives requests: `{user_id, type, template_id, params, channels[], priority}`
- Validates request, checks user preferences, applies templates
- Publishes to Kafka topic partitioned by priority

### User Preferences
- Stored in PostgreSQL, cached in Redis
- Per-channel opt-in/out (push, email, SMS)
- Quiet hours / do-not-disturb windows
- Frequency caps (max N notifications per hour)

### Message Queue (Kafka)
- Separate topics by priority: `notifications.critical`, `notifications.high`, `notifications.low`
- Workers consume critical first → graceful degradation under load
- Kafka provides durability (no message loss) and replay capability

### Delivery Workers

| Channel | Provider | Considerations |
|---------|----------|---------------|
| **Push** | APNs (iOS), FCM (Android) | Device tokens can go stale; handle token refresh |
| **Email** | SES, SendGrid | Bounce handling, spam score, warm-up IP pools |
| **SMS** | Twilio, SNS | Cost per message, carrier rate limits, opt-out compliance |

### Rate Limiting
- Per-user: Max N notifications per time window (prevent spam)
- Per-provider: Respect external API rate limits (SES: 200/sec default)
- Global: Protect system under traffic spikes

## Reliability

- **At-least-once**: Kafka consumer commits offset only after confirmed delivery
- **Deduplication**: Idempotency key per notification — check before sending
- **Retry with backoff**: Exponential backoff on provider failures (1s, 2s, 4s, 8s...)
- **Dead letter queue**: Failed notifications after max retries → DLQ for manual review
- **Circuit breaker**: If a provider is down, stop sending and fail fast

## Tracking

- Log delivery events: `sent`, `delivered`, `opened`, `clicked`, `bounced`
- Store in time-series DB or append to Kafka → analytics pipeline
- Delivery rate dashboards per channel and template

## Interview Tip

The core challenge is reliability at scale. Show you understand: priority queuing, per-channel delivery semantics, rate limiting at multiple levels, and idempotent delivery. Mention that third-party providers (APNs, SES) are the biggest source of failures.
