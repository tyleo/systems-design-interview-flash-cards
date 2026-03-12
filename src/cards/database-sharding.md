# Database Sharding

Splitting a database into smaller, independent pieces (shards) across multiple servers.

## When to Shard

- Single database hitting **storage limits** (typically multi-TB)
- **Write throughput** exceeds single-node capacity
- **Read throughput** can't be solved by replicas alone

## Sharding Strategies

### Hash-Based (Key-Based)
- `shard = hash(key) % num_shards`
- Even distribution
- Hard to do range queries
- Adding/removing shards requires major data migration (unless using consistent hashing)

### Range-Based
- Split by value range (e.g., users A-M → shard 1, N-Z → shard 2)
- Good for range queries
- Risk of **hotspots** (uneven distribution)

### Directory-Based
- Lookup table maps keys to shards
- Most flexible
- Lookup table becomes single point of failure and bottleneck

## Key Considerations

- **Shard key choice is critical**: Must distribute data evenly AND support your most common queries
- **Cross-shard queries are expensive**: JOINs across shards require scatter-gather
- **Rebalancing is painful**: Moving data between shards is slow and risky
- **Application complexity increases**: Routing logic, distributed transactions, cross-shard aggregation

## Alternatives Before Sharding

1. **Vertical scaling** (bigger machine)
2. **Read replicas** (scale reads)
3. **Caching** (reduce DB load)
4. **Table partitioning** (within single DB)
5. **Archive old data** (reduce active dataset)

## Key Interview Point

Sharding is a **last resort**. Always discuss simpler alternatives first. A single PostgreSQL instance handles ~50K TPS and several TB of data.
