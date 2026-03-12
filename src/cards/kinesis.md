# AWS Kinesis Data Streams

Managed real-time data streaming service. AWS's alternative to Kafka.

## Key Limits (Per Shard)

| Operation | Limit |
|-----------|-------|
| Write throughput | **1 MB/sec** or **1,000 records/sec** |
| Read throughput | **2 MB/sec** (shared across all consumers) |
| Enhanced fan-out | **2 MB/sec per consumer** (dedicated) |

## Capacity Modes

| Mode | How It Works |
|------|-------------|
| **Provisioned** | You choose shard count. Pay per shard-hour. Total throughput = shards × per-shard limit. |
| **On-Demand** | Auto-scales. Starts at 4 MB/s write, scales to **200 MB/s** (200K records/sec). Pay per GB. |

## Kinesis vs Kafka

| Property | Kinesis | Kafka |
|----------|---------|-------|
| Management | Fully managed (serverless) | Self-managed or MSK |
| Throughput per partition/shard | **1 MB/s write, 2 MB/s read** (hard limit) | No inherent limit (hardware-bound) |
| Aggregate throughput | Scale by adding shards | **~1M msg/sec** per broker |
| Retention | 24 hours default, up to **365 days** | Configurable (unlimited) |
| Ordering | Per-shard | Per-partition |
| Pricing | Per shard-hour + per GB | Infrastructure cost |
| Consumer model | Push (enhanced fan-out) or pull | Pull only |
| Ecosystem | AWS-native (Lambda, Firehose) | Rich open-source (Connect, Streams, Flink) |

## When to Choose Kinesis

- Already in AWS ecosystem, want zero operational overhead
- Moderate throughput requirements
- Need direct Lambda integration
- Want auto-scaling (on-demand mode)

## When to Choose Kafka (or MSK)

- Need very high throughput (>200 MB/s)
- Want longer/unlimited retention with replay
- Need rich ecosystem (Kafka Connect, Kafka Streams)
- Multi-cloud or hybrid deployment

## Related Services

- **Kinesis Firehose**: Load streaming data into S3, Redshift, Elasticsearch (no code)
- **Kinesis Analytics**: SQL or Flink on streaming data
- **MSK (Managed Streaming for Kafka)**: AWS-managed Kafka
