# Caching Tradeoffs: When to Cache and When Not To

Caching can dramatically improve performance but introduces complexity. Know when it helps and when it hurts.

## When Caching Helps

| Scenario | Why |
|----------|-----|
| Read-heavy workloads (reads >> writes) | Amortize DB cost across many cache hits |
| Expensive computations | Avoid re-computing the same result |
| Data that changes infrequently | Low invalidation overhead |
| Tolerance for slightly stale data | Cache-aside with TTL works well |
| Hot data / power-law access patterns | Small cache covers most requests |

## When Caching Hurts

| Scenario | Why |
|----------|-----|
| Write-heavy workloads | Constant invalidation, cache always stale |
| Data changes on every read | Cache never hits |
| Strong consistency required | Stale cache = incorrect behavior |
| Uniform access patterns | Large cache needed, low hit rate |
| Small dataset that fits in DB memory | DB is already fast enough |

## Cache vs No Cache: Decision Flow

```
Is the data read frequently?
  └── No → Don't cache
  └── Yes → Does it change often?
       └── Yes → Is staleness acceptable?
            └── No → Don't cache (or use write-through)
            └── Yes → Cache with short TTL
       └── No → Cache with longer TTL
```

## Where to Cache

| Layer | What | Tool |
|-------|------|------|
| Client/Browser | Static assets, API responses | HTTP cache headers, service worker |
| CDN | Static files, some API responses | CloudFront, Cloudflare |
| API Gateway | Repeated API responses | API Gateway caching |
| Application | DB query results, computed values | Redis / ElastiCache |
| Database | Query plan cache, buffer pool | Built-in (PostgreSQL shared_buffers) |

## Cache Hit Rate

- Below **80%**: Probably not worth the complexity
- **80-95%**: Good — typical for well-chosen cache keys
- Above **95%**: Excellent — significant DB load reduction

**Rule of thumb**: If your cache hit rate is low, you're paying for cache infrastructure without the benefit. Revisit your cache key design or whether caching is appropriate.

## Cost of Caching

- Infrastructure cost (Redis cluster)
- Code complexity (invalidation logic, error handling)
- Debugging difficulty (stale data issues are hard to reproduce)
- Operational burden (monitoring, capacity planning)
- Consistency risk (stale reads)

**Simple is better**: If your DB can handle the load, don't add a cache. A cache is an optimization, not a default.
