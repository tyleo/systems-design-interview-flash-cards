# Redis

In-memory, single-threaded data structure store. Extremely fast but trades durability for speed.

## Performance

- **~100K+ ops/sec** per node
- **Sub-millisecond** latency (microsecond range)
- O(1) for most operations

## Data Structures

| Structure | Use Case |
|-----------|----------|
| Strings | Caching, counters, sessions |
| Hashes | Object storage (user profiles) |
| Lists | Message queues, activity feeds |
| Sets | Unique items, tags, intersections |
| Sorted Sets | Leaderboards, priority queues, rate limiting |
| Bloom Filters | Probabilistic membership testing |
| Streams | Event streaming (lightweight Kafka alternative) |
| Geo Indexes | Location-based queries |

## Common Use Cases in System Design

1. **Caching**: TTL-based eviction. Cache-aside pattern.
2. **Rate Limiting**: INCR + TTL per key (user/IP/endpoint)
3. **Leaderboards**: Sorted sets with O(log n) rank queries
4. **Distributed Locking**: SETNX + TTL. Redlock for multi-node safety.
5. **Pub/Sub**: Simple real-time messaging (at-most-once, no durability)
6. **Session Store**: Fast read/write for session data

## Clustering

- Uses 16,384 **hash slots** mapped to nodes
- All data for a request must be on a **single node** (no cross-node operations)
- Key design = scaling strategy

## Gotchas

- **Single-threaded**: One slow command blocks everything
- **Memory-only by default**: Not durable. AOF/RDB persistence available but not guaranteed.
- **Hot key problem**: No built-in solution; must replicate or shard manually
- **No cross-node transactions**
