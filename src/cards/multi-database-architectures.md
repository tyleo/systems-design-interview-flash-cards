# Multi-Database Architectures

Most production systems use multiple databases, each chosen for specific access patterns.

## Detailed Comparison

| Property | PostgreSQL | DynamoDB | Cassandra | MongoDB | Redis |
|----------|-----------|----------|-----------|---------|-------|
| Type | Relational | Key-value/doc | Wide-column | Document | In-memory |
| Consistency | Strong (ACID) | Tunable | Tunable | Strong (single doc) | Strong (single node) |
| Scale model | Vertical (+ read replicas) | Horizontal (auto) | Horizontal (manual) | Horizontal (sharded) | Horizontal (cluster) |
| Query power | SQL, JOINs, subqueries | Limited (key lookups) | Limited (partition key) | Rich (nested docs) | Data structure ops |
| Write speed | Good (~50K TPS) | Very good | Excellent | Good | Excellent (~100K ops/s) |
| Read speed | Good | Very good | Good | Good | Excellent (<1ms) |
| Managed AWS | RDS / Aurora | DynamoDB | Keyspaces | DocumentDB | ElastiCache |

## Common Architectures

**E-commerce:**
PostgreSQL (orders, users) + Redis (sessions, cart cache) + Elasticsearch (product search) + S3 (images)

**Social Media:**
PostgreSQL (user profiles) + Cassandra (feeds, timelines) + Redis (cache, counters) + Elasticsearch (search)

**Real-time Analytics:**
Kafka (ingestion) + Cassandra (raw events) + Redis (real-time aggregates) + PostgreSQL (configured entities)

**IoT:**
Kinesis (ingestion) + InfluxDB/TimescaleDB (metrics) + S3 (raw data archive) + PostgreSQL (device metadata)
