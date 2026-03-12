# MongoDB

Document-oriented NoSQL database. Stores data as flexible JSON-like documents (BSON).

## Key Limits

| Property | Limit |
|----------|-------|
| Max document size | **16 MB** |
| Max index entry | **1,024 bytes** |
| Max indexes per collection | **64** |
| Namespace limit | **~100,000 collections + indexes** before perf degrades |
| Sort in memory (no index) | **32 MB** result set max |

## Data Model

- **Database** → **Collection** → **Document**
- Documents are BSON (Binary JSON) — supports nested objects and arrays
- Schema-less: documents in same collection can have different fields
- **Embedded documents** (denormalized) vs **references** (normalized) — choose based on access patterns

## Storage Engine: WiredTiger

- Default storage engine
- **Document-level locking** (not collection-level)
- **Compression**: Snappy (default), zlib, zstd
- **Cache**: Uses 50% of available RAM minus 1 GB by default
- Supports both B-tree and LSM tree indexes

## Replication: Replica Sets

- **Primary** handles all writes
- **Secondaries** (up to 50) replicate from primary, serve reads
- Automatic **failover**: If primary dies, election picks new primary (~10-30 seconds)
- **Write concern**: Control how many replicas must acknowledge a write

## Sharding

- **Shard key** determines data distribution (choose carefully — can't change easily)
- **Config servers** store metadata and chunk mappings
- **mongos** routers direct queries to correct shard
- Supports: hashed sharding (even distribution) and ranged sharding (range queries)

## When to Use MongoDB

- Flexible/evolving schema (rapid prototyping)
- Document-centric data (content management, catalogs, user profiles)
- Need for rich queries on nested structures
- Moderate scale with good read/write balance

## When NOT to Use

- Complex transactions across many documents (limited multi-doc transactions)
- Heavy JOINs / relational data → use PostgreSQL
- Extreme write throughput → consider Cassandra
