# AWS ElastiCache

Managed in-memory data store service. Supports Redis (Valkey) and Memcached.

## Redis vs Memcached on ElastiCache

| Feature | Redis (Valkey) | Memcached |
|---------|---------------|-----------|
| Data structures | Rich (strings, hashes, lists, sets, sorted sets) | Simple key-value only |
| Persistence | Yes (AOF, snapshots) | No |
| Replication | Yes (up to 5 replicas per shard) | No |
| Clustering | Yes (up to 500 shards) | Yes (up to 300 nodes) |
| Pub/Sub | Yes | No |
| Transactions | Yes (MULTI/EXEC) | No |
| Multi-threaded | No (single-threaded + I/O threads) | Yes |
| Use case | Caching + data structures + HA | Simple caching, maximum simplicity |

**Bottom line**: Almost always choose Redis unless you only need simple caching with maximum simplicity.

## Cluster Mode (Redis)

- **Cluster Mode Disabled**: Single shard, up to 5 replicas. Data fits in one node.
- **Cluster Mode Enabled**: Up to 500 shards, data partitioned across shards. Horizontal scaling.

## Key Limits

| Property | Value |
|----------|-------|
| Max node types | Up to ~635 GB RAM per node (r7g.16xlarge) |
| Shards (cluster mode) | Up to **500** |
| Replicas per shard | Up to **5** |
| Memcached nodes per cluster | Up to **60** |
| Serverless throughput | Up to **5M requests/sec** per cache |

## ElastiCache Serverless

- Auto-scales based on traffic
- Microsecond read latency
- No cluster management needed
- Pay per request + data stored

## Common Patterns

- **Session store**: Fast reads for user sessions, TTL for auto-expiry
- **Database cache**: Cache-aside pattern with RDS/Aurora
- **Rate limiting**: Redis INCR + EXPIRE per key
- **Leaderboards**: Redis sorted sets
- **Real-time analytics**: Redis data structures for counters and aggregations
