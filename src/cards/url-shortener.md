# Design: URL Shortener (TinyURL/Bit.ly)

Designing a service that converts long URLs into short, unique aliases and redirects users to the original URL.

## Requirements

- **Functional**: Shorten URLs, redirect short→long, optional custom aliases, optional expiration
- **Non-functional**: Low latency redirects (<100ms), high availability, short URLs should not be guessable
- **Scale**: ~100M URLs created/day, 10:1 read/write ratio → ~1B redirects/day → ~12K reads/sec

## Short URL Generation

| Approach | How It Works | Pros | Cons |
|----------|-------------|------|------|
| **Hash + Truncate** | MD5/SHA256 of long URL, take first 7 chars | Deterministic, same URL → same short | Collisions, need collision resolution |
| **Counter-based (Base62)** | Global counter → Base62 encode | No collisions, predictable | Sequential = guessable, counter is SPOF |
| **Pre-generated IDs** | Generate random IDs in batch, store in pool | Fast, no collisions at write time | Need to manage ID pool, coordination |
| **Snowflake-style** | Timestamp + worker ID + sequence | Distributed, no coordination | Longer IDs, more complex |

**Base62** (a-z, A-Z, 0-9): 7 characters = 62^7 = ~3.5 trillion unique URLs.

## Architecture

```
Client → Load Balancer → API Service → Cache (Redis) → Database
                                ↓
                         Write: generate short URL, store mapping
                         Read:  lookup short URL → 301/302 redirect
```

## Storage

- **Database**: Key-value store ideal (DynamoDB, Redis). Schema: `short_url → {long_url, created_at, expiry, user_id}`
- **Storage estimate**: 100M URLs/day × 365 days × 1KB = ~36TB/year
- **Cache**: Redis for hot URLs. 80/20 rule — 20% of URLs get 80% of traffic

## Key Design Decisions

| Decision | Choice | Why |
|----------|--------|-----|
| **301 vs 302 redirect** | 302 (temporary) | Allows tracking click analytics; 301 would be cached by browser |
| **Read optimization** | Redis cache + DB | Most reads hit cache; cache miss falls through to DB |
| **Write strategy** | Check-and-insert | Check for collision, retry with new hash if found |
| **Expiration** | TTL in DB + lazy cleanup | Background job purges expired URLs periodically |

## Scaling Considerations

- **Read-heavy**: Cache aggressively, replicate DB reads
- **Partitioning**: Hash-based sharding on short URL key
- **Rate limiting**: Per-user/IP to prevent abuse
- **Analytics**: Async — log clicks to Kafka, process with stream processor

## Interview Tip

This is often a 15-minute warm-up question. Keep the design simple. The interviewer wants to see: ID generation strategy, storage choice, caching for reads, and 301 vs 302 trade-off.
