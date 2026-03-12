# Apache Kafka

Distributed event streaming platform for high-throughput, durable, ordered message processing.

## Architecture

- **Broker**: Individual server in the cluster
- **Topic**: Logical grouping of messages (like a category)
- **Partition**: Ordered, immutable log within a topic. Unit of parallelism.
- **Consumer Group**: Set of consumers where each partition is read by exactly one consumer

## Key Numbers

- **Single broker**: ~1TB storage, ~1M messages/sec (varies by message size + hardware)
- **Recommended message size**: < 1MB (store large blobs in S3, send pointer via Kafka)
- **Typical replication factor**: 3 for production

## Ordering & Delivery

- **Ordering guarantee**: Only within a partition (same key → same partition)
- **Default delivery**: At-least-once (consumer may reprocess on crash)
- **Exactly-once**: Requires idempotent producers + transactional API
- **Pull-based**: Consumers poll brokers (control their own rate)

## Key Concepts

- **Offset**: Sequential ID per message in a partition. Consumers commit offsets to track progress.
- **Consumer Lag**: Gap between producer offset and consumer offset. Monitor for bottlenecks.
- **Retention**: Time-based or size-based. Enables replaying from any point in the log.
- **ISR (In-Sync Replicas)**: Followers caught up with leader. `acks=all` waits for all ISR.

## When to Use Kafka

- Async processing (video transcoding, email sending)
- Event sourcing / audit logs
- Stream processing pipelines
- Decoupling producers from consumers
- Multi-consumer fan-out (each consumer group gets all messages)

## Gotchas

- Partitions can't be reduced after creation — plan ahead
- Large messages degrade performance
- Consumer rebalancing can cause temporary pauses
