# Caching Strategies

Caching reduces latency and database load. A cache hit on Redis takes ~1ms vs 20-50ms for a typical DB query.

## Cache-Aside (Lazy Loading)

1. App checks cache first
2. On **miss**: query DB, write result to cache, return
3. On **hit**: return cached data

**Pros**: Only caches what's actually requested. Cache failure doesn't break the system.
**Cons**: Cache miss = 3 round trips (cache check + DB + cache write). Stale data possible.

## Write-Through

1. App writes to cache **and** DB simultaneously
2. Cache always has latest data

**Pros**: Cache is never stale.
**Cons**: Write latency (2 writes per operation). Caches data that may never be read.

## Write-Behind (Write-Back)

1. App writes to cache only
2. Cache asynchronously flushes to DB

**Pros**: Lowest write latency. Batches DB writes.
**Cons**: Risk of data loss if cache fails before flush.

## Key Challenges

- **Cache Invalidation**: "One of the two hard things in CS." TTL is the simplest approach.
- **Cache Stampede**: Many requests hit DB simultaneously when a popular key expires. Use locking or staggered TTLs.
- **Hot Key Problem**: Single popular key overwhelms one cache node. Replicate hot keys across nodes.

## When to Cache

- Reads >> Writes
- Data changes infrequently
- Acceptable to serve slightly stale data
