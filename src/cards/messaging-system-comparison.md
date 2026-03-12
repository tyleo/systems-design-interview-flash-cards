# Messaging System Comparison

Choosing the right messaging system depends on delivery pattern, throughput, and ordering needs.

## Quick Comparison

| Property | SQS | SNS | Kafka | Kinesis |
|----------|-----|-----|-------|---------|
| Pattern | Queue (point-to-point) | Pub/Sub (fan-out) | Both | Both |
| Ordering | FIFO mode only | FIFO mode only | Per partition | Per shard |
| Throughput | Unlimited (standard) | High | **Very high (~1M msg/s/broker)** | **1 MB/s per shard** |
| Retention | Up to 14 days | No retention (immediate) | Configurable (unlimited) | Up to 365 days |
| Replay | No | No | **Yes** (any offset) | **Yes** (any position) |
| Management | Fully managed | Fully managed | Self-managed or MSK | Fully managed |

## Synchronous vs Asynchronous

| Pattern | When | Tool |
|---------|------|------|
| Synchronous (request-response) | Client needs immediate result | HTTP / gRPC |
| Async queue | Fire-and-forget, processing can be delayed | SQS, Kafka |
| Async pub/sub | Multiple consumers need the same event | SNS, Kafka, Kinesis |

## Key Design Question

**"Do consumers need to replay messages?"**
- No → SQS/SNS (simpler, cheaper)
- Yes → Kafka/Kinesis (log-based, replayable)
