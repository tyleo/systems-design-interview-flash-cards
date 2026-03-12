# Database Selection Framework

Choosing the right database is one of the most important systems design decisions. Start with access patterns.

## Quick Decision Guide

| Need | Best Fit |
|------|----------|
| ACID transactions, complex queries, JOINs | **PostgreSQL / Aurora** |
| Simple key-value lookups at massive scale | **DynamoDB** |
| Extreme write throughput, time-series | **Cassandra** |
| Flexible schema, nested documents | **MongoDB** |
| Full-text search, log analytics | **Elasticsearch / OpenSearch** |
| Caching, sub-ms latency | **Redis (ElastiCache)** |
| Graph traversals, relationships | **Neo4j / Neptune** |
| Time-series metrics, IoT | **InfluxDB / TimescaleDB / Prometheus** |
| Blob/file storage | **S3** |

## Key Questions to Ask

1. **Access pattern**: Key lookups? Range queries? Full-text search? Graph traversals?
2. **Consistency**: Do we need strong consistency or is eventual OK?
3. **Scale**: Read-heavy or write-heavy? How much data? Growth rate?
4. **Schema**: Fixed or evolving? Relational or hierarchical?
5. **Operational**: Managed service OK? Existing team expertise?
