# Flash Card Summary

92 cards organized by category.

## Core Concepts (7)
- [CAP Theorem](cards/cap-theorem.md)
- [ACID vs BASE](cards/acid-vs-base.md)
- [SQL vs NoSQL](cards/sql-vs-nosql.md)
- [Latency Numbers](cards/latency-numbers.md)
- [Back-of-Envelope Estimation](cards/back-of-envelope-estimation.md)
- [Horizontal vs Vertical Scaling](cards/horizontal-vs-vertical-scaling.md)
- [Idempotency](cards/idempotency.md)

## Architecture Patterns (6)
- [Microservices vs Monolith](cards/microservices-vs-monolith.md)
- [Load Balancing](cards/load-balancing.md)
- [Consistent Hashing](cards/consistent-hashing.md)
- [Reverse Proxy](cards/reverse-proxy.md)
- [Event-Driven Architecture](cards/event-driven-architecture.md)
- [Event Sourcing & CQRS](cards/event-sourcing-and-cqrs.md)

## Resilience Patterns (4)
- [Circuit Breaker](cards/circuit-breaker.md) — Fail fast, prevent cascading failures
- [Bulkhead Pattern](cards/bulkhead-pattern.md) — Resource isolation between dependencies
- [Saga Pattern](cards/saga-pattern.md) — Distributed transactions via compensating actions
- [Backpressure](cards/backpressure.md) — Flow control, load shedding

## Distributed Systems Theory (3)
- [Consensus Algorithms](cards/consensus-algorithms.md) — Raft, Paxos, 2PC, BFT
- [Distributed Clocks](cards/distributed-clocks.md) — Lamport, vector clocks, HLC, TrueTime
- [Quorum Systems](cards/quorum-systems.md) — W+R>N, sloppy quorums, read repair

## Communication Protocols (2)
- [Request-Response Protocols](cards/request-response-protocols.md) — HTTP/REST, gRPC
- [Real-Time Protocols](cards/real-time-protocols.md) — WebSockets, SSE, Long Polling

## Authentication & Authorization (5)
- [OAuth 2.0](cards/oauth-2.0.md)
- [JWT](cards/jwt.md)
- [Sessions vs JWT](cards/sessions-vs-jwt.md)
- [API Authentication Patterns](cards/api-authentication-patterns.md)
- [Authorization Models](cards/authorization-models.md) — RBAC, ABAC, ReBAC, Zanzibar

## Security (2)
- [Encryption & Key Management](cards/encryption-and-key-management.md) — Envelope encryption, KMS, TLS/mTLS
- [DDoS Mitigation](cards/ddos-mitigation.md) — L3/L4 vs L7 attacks, WAF, defense-in-depth

## Caching & Content Delivery (4)
- [Caching Strategies](cards/caching-strategies.md) — Cache-aside, write-through, write-behind
- [Caching Tradeoffs](cards/caching-tradeoffs.md) — When to cache vs not
- [CDN](cards/cdn.md)
- [DNS](cards/dns.md)

## Databases — Relational (3)
- [PostgreSQL](cards/postgresql.md)
- [RDS](cards/rds.md)
- [Aurora](cards/aurora.md)

## Databases — NoSQL (5)
- [DynamoDB](cards/dynamodb.md)
- [Cassandra](cards/cassandra.md)
- [MongoDB](cards/mongodb.md)
- [Graph Databases](cards/graph-databases.md) — Neo4j, Neptune
- [Time-Series Databases](cards/time-series-databases.md) — Prometheus, InfluxDB

## Databases — Search (2)
- [Elasticsearch](cards/elasticsearch.md)
- [OpenSearch](cards/opensearch.md)

## Databases — In-Memory (2)
- [Redis](cards/redis.md)
- [ElastiCache](cards/elasticache.md)

## Databases — Vector (1)
- [Vector Databases](cards/vector-databases.md) — HNSW, Pinecone, pgvector

## Database Operations (5)
- [Database Sharding](cards/database-sharding.md)
- [Database Replication](cards/database-replication.md)
- [Connection Pooling](cards/connection-pooling.md)
- [B-Tree vs LSM Indexes](cards/b-tree-vs-lsm.md)
- [Specialized Indexes](cards/specialized-indexes.md)

## Messaging & Streaming (6)
- [Kafka](cards/kafka.md)
- [SQS & SNS](cards/sqs-and-sns.md) — Including SNS batching and filtering
- [Kinesis](cards/kinesis.md)
- [EventBridge](cards/eventbridge.md)
- [Messaging System Comparison](cards/messaging-system-comparison.md) — SQS vs SNS vs Kafka vs Kinesis
- [Kafka vs Kinesis](cards/kafka-vs-kinesis.md)

## Container Orchestration (1)
- [Kubernetes](cards/kubernetes.md) — Pods, services, deployments, HPA, Ingress, service mesh

## AWS Compute (5)
- [Lambda](cards/lambda.md)
- [ECS](cards/ecs.md)
- [Fargate](cards/fargate.md)
- [API Gateway](cards/api-gateway.md)
- [API Gateway Throttling](cards/api-gateway-throttling.md)

## AWS Infrastructure (3)
- [S3](cards/s3.md)
- [CloudFront](cards/cloudfront.md)
- [Route 53](cards/route-53.md)

## Observability & Monitoring (4)
- [Observability (Three Pillars)](cards/observability-three-pillars.md) — Logs, metrics, traces
- [Monitoring Methods & Alerting](cards/monitoring-methods.md) — RED, USE, alerting best practices
- [CloudWatch](cards/cloudwatch.md)
- [Dashboard Design](cards/dashboard-design.md) — Grafana, dashboard principles

## Processing (2)
- [Batch vs Stream Processing](cards/batch-vs-stream-processing.md) — Spark, Flink, MapReduce
- [Rate Limiting](cards/rate-limiting.md) — Token bucket, sliding window

## Probabilistic Data Structures (1)
- [Probabilistic Data Structures](cards/probabilistic-data-structures.md) — Bloom filters, HyperLogLog, Count-Min Sketch

## AI/ML Infrastructure (5)
- [LLM Inference API](cards/llm-inference-api.md) — Batching, GPU serving, KV cache
- [RAG Architecture](cards/rag-architecture.md) — Chunking, hybrid retrieval, reranking
- [GPU Infrastructure](cards/gpu-infrastructure.md) — GPU specs, NVLink, model parallelism
- [Model Serving](cards/model-serving.md) — Quantization, speculative decoding, PagedAttention
- [Distributed Training](cards/distributed-training.md) — Data/tensor/pipeline parallelism, FSDP/ZeRO

## Design Scenarios (9)
- [URL Shortener](cards/url-shortener.md) — ID generation, 301 vs 302, caching
- [Chat System](cards/chat-system.md) — WebSocket routing, connection registry, fan-out
- [Notification System](cards/notification-system.md) — Multi-channel delivery, priority queuing
- [Social Media Feed](cards/social-media-feed.md) — Hybrid fan-out, celebrity problem, ranking
- [Search Engine](cards/search-engine.md) — Inverted index, BM25, autocomplete
- [Ride-Sharing](cards/ride-sharing.md) — Geospatial indexing, H3/geohash, matching
- [E-Commerce](cards/e-commerce.md) — Inventory reservation, saga checkout, CDC
- [Real-Time Collaborative Editing](cards/real-time-collaborative-editing.md) — OT, CRDTs
- [Video Streaming](cards/video-streaming.md) — Transcoding, HLS/DASH, adaptive bitrate

## Tradeoff Comparisons (5)
- [Lambda vs Fargate](cards/lambda-vs-fargate.md)
- [EC2 vs Batch](cards/ec2-vs-batch.md)
- [Database Selection Framework](cards/database-selection-framework.md)
- [Multi-Database Architectures](cards/multi-database-architectures.md)
- [Storage Tradeoffs](cards/storage-tradeoffs.md) — Object vs Block vs File
