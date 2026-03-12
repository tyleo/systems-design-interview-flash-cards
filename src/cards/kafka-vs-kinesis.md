# Kafka vs Kinesis

Two streaming platforms for high-throughput, replayable event processing.

## Comparison

| Property | Kafka | Kinesis |
|----------|-------|---------|
| Throughput | **Very high (~1M msg/s/broker)** | **1 MB/s per shard** (200 MB/s on-demand) |
| Retention | Configurable (unlimited) | Up to 365 days |
| Replay | **Yes** (any offset) | **Yes** (any position) |
| Delivery | At-least-once (exactly-once possible) | At-least-once |
| Consumer model | Pull | Pull or Push (enhanced fan-out) |
| Management | Self-managed or MSK | Fully managed |

## When to Use Kafka (or MSK)

- Very high throughput requirements
- Need to **replay** messages from any point
- Event sourcing / audit log (append-only log)
- Multiple consumer groups reading same data
- Complex stream processing (Kafka Streams, Flink)

## When to Use Kinesis

- Similar to Kafka but want AWS-managed simplicity
- Moderate throughput (up to 200 MB/s on-demand)
- Direct integration with Lambda, Firehose, Analytics
- Don't need Kafka's ecosystem
