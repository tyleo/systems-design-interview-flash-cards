# PostgreSQL

Open-source relational database. The go-to RDBMS for systems design interviews.

## Performance Numbers (Single Node)

| Metric | Approximate Value |
|--------|-------------------|
| Simple read TPS | **~150,000/sec** (tuned, local) |
| Write TPS | **~50,000/sec** (tuned) |
| Practical TPS (network) | **10,000–50,000/sec** |
| Max connections (default) | **100** (increase with caution) |
| Max database size | **Unlimited** (practical: few TB before perf degrades) |
| Max row size | **1.6 TB** |
| Max columns per table | **250–1,600** (depends on types) |

## Architecture

- **Process-per-connection** model: Each connection spawns an OS process
- Context switching overhead grows with connections → use **connection pooling** (PgBouncer)
- **MVCC** (Multi-Version Concurrency Control): Readers don't block writers
- **WAL** (Write-Ahead Log): All changes logged before applied, ensuring durability

## Key Features for System Design

- **ACID compliant**: Strong consistency, full transaction support
- **Rich indexing**: B-tree (default), Hash, GiST (geospatial), GIN (full-text), BRIN (large sequential)
- **JSONB**: Queryable JSON storage (can serve as both SQL and document store)
- **Partitioning**: Range, list, or hash partitioning for large tables
- **Logical Replication**: Stream changes to replicas (read scaling)
- **Extensions**: PostGIS (geospatial), pg_trgm (fuzzy search), TimescaleDB (time series)

## Scaling Strategies

1. **Read replicas**: Offload reads to followers
2. **Connection pooling**: PgBouncer or pgpool-II
3. **Partitioning**: Split large tables by range/hash
4. **Sharding**: Application-level (Citus extension for managed sharding)

## When to Reach for Something Else

- Write throughput > what a single node handles → consider Cassandra
- Sub-millisecond latency caching → add Redis
- Full-text search at scale → add Elasticsearch
- Massive horizontal scale → consider DynamoDB or Cassandra
