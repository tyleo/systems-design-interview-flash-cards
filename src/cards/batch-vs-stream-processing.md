# Batch vs Stream Processing

Two paradigms for processing large volumes of data.

## Batch Processing

Process a **bounded, complete dataset** in one job.

- Data is collected, stored, then processed in bulk
- Latency: **Minutes to hours**
- Examples: Daily reports, ETL jobs, ML model training, data warehouse loads

| Framework | Notes |
|-----------|-------|
| **MapReduce** | Original (Hadoop). Map + shuffle + reduce. Disk-heavy, slow. |
| **Apache Spark** | In-memory processing. 10-100x faster than MapReduce. |
| **AWS Glue** | Serverless Spark ETL. |
| **AWS EMR** | Managed Hadoop/Spark clusters. |

## Stream Processing

Process an **unbounded, continuous flow** of data in real-time.

- Events processed as they arrive
- Latency: **Milliseconds to seconds**
- Examples: Real-time dashboards, fraud detection, live recommendations

| Framework | Notes |
|-----------|-------|
| **Apache Flink** | True event-at-a-time streaming. Lowest latency. |
| **Spark Structured Streaming** | Micro-batching (near real-time, not true streaming). |
| **Kafka Streams** | Lightweight, runs in your app (no separate cluster). |
| **AWS Kinesis Analytics** | Managed Flink on Kinesis streams. |
| **AWS Lambda** | Event-driven, per-record processing (simple cases). |

## Spark vs Flink

| Property | Spark | Flink |
|----------|-------|-------|
| Model | Micro-batch (stream = tiny batches) | True event streaming |
| Latency | ~100ms-seconds | ~1-10ms |
| Throughput | Very high | High |
| Batch processing | Excellent (primary strength) | Supported |
| State management | Checkpoint-based | Built-in, incremental |
| Maturity | More mature, larger ecosystem | Growing rapidly |

## When to Use Which

| Use Case | Approach |
|----------|----------|
| Daily sales reports | Batch (Spark) |
| Real-time fraud detection | Stream (Flink) |
| ML model training on historical data | Batch (Spark) |
| Live dashboard metrics | Stream (Flink/Kafka Streams) |
| Data warehouse ETL | Batch (Spark/Glue) |
| Real-time recommendations | Stream (Flink) |
| Log aggregation | Either (batch for analysis, stream for alerting) |

## Lambda Architecture

Combines both: batch layer (complete, accurate) + speed layer (real-time, approximate). Query layer merges results. Complex to maintain — trend is toward **Kappa architecture** (stream-only with replay capability via Kafka).
