# B-Tree vs LSM Tree Indexes

Two fundamental data structures for database indexing with opposite performance trade-offs.

## B-Tree Index

The default index type in most RDBMS (PostgreSQL, MySQL).

- **Self-balancing** tree structure
- Data stored in **pages** (typically 4 KB)
- O(log n) lookups, range queries, and sorted access
- **In-place updates**: Modifies data on disk directly
- Best for: **Read-heavy workloads**, range queries, exact lookups

## LSM Tree (Log-Structured Merge Tree)

Used by Cassandra, RocksDB, LevelDB, HBase.

- **Append-only** writes (no random disk seeks)
- Write path: WAL → Memtable (memory) → SSTable (disk)
- Periodic **compaction** merges SSTables and removes deleted data
- Best for: **Write-heavy workloads** (sequential writes are fast)

## Comparison

| Property | B-Tree | LSM Tree |
|----------|--------|----------|
| Write speed | Slower (random I/O) | Faster (sequential I/O) |
| Read speed | Faster (direct lookup) | Slower (check memtable + SSTables) |
| Space amplification | Lower | Higher (before compaction) |
| Write amplification | Lower | Higher (compaction rewrites) |
| Best for | Read-heavy / OLTP | Write-heavy / time-series |

## Write-Ahead Log (WAL)

Before any change is applied to the main data store, it's written to an **append-only log on disk**. If the server crashes, the WAL can replay operations to recover.

Used by both B-Tree databases (PostgreSQL) and LSM Tree databases (Cassandra).
