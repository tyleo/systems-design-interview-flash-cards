# Apache Cassandra

Distributed, wide-column NoSQL database. Optimized for high write throughput with tunable consistency.

## Architecture

- **Peer-to-peer**: No single point of failure (no master node)
- **Consistent hashing**: Virtual nodes (vnodes) for data distribution
- **Gossip protocol**: Nodes share state information probabilistically
- **Replication**: Configurable per keyspace (typically RF=3)

## Data Model

- **Keyspace** → **Table** → **Row** → **Column**
- **Primary Key** = Partition Key + Clustering Key(s)
  - Partition key: determines which node stores the row
  - Clustering key: determines sort order within a partition
- **Query-driven design**: Model tables around access patterns, not entities
- Denormalization is expected (duplicate data across tables)

## Write Path (LSM Tree)

1. Write → **Commit Log** (durability, append-only)
2. Write → **Memtable** (in-memory sorted structure)
3. Memtable flushes → **SSTable** (immutable on-disk file)
4. **Compaction** merges SSTables, removes tombstones

## Tunable Consistency

| Level | Meaning | Trade-off |
|-------|---------|-----------|
| ONE | Single replica acknowledges | Fastest, least consistent |
| QUORUM | Majority (n/2 + 1) acknowledges | Balanced |
| ALL | All replicas acknowledge | Slowest, strongest consistency |

QUORUM reads + QUORUM writes = strong consistency (overlapping nodes).

## Strengths & Weaknesses

| Strengths | Weaknesses |
|-----------|-----------|
| Excellent write throughput | Slower reads than RDBMS |
| Linear horizontal scaling | No JOINs or complex queries |
| No single point of failure | Eventual consistency by default |
| Tunable consistency | Complex data modeling |

## Best Fit

Massive write-heavy workloads with horizontal scaling requirements.
