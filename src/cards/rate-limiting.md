# Rate Limiting

Controls the rate of requests a client can make to prevent abuse and protect resources.

## Common Algorithms

### Token Bucket
- Bucket holds up to N tokens (burst capacity)
- Tokens refill at a steady rate (sustained throughput)
- Each request consumes 1 token; rejected if empty
- **Two parameters**: bucket size (max burst) + refill rate
- Used by: AWS API Gateway, Stripe

### Sliding Window Counter
- Track request count in current time window
- Weight current and previous window proportionally
- Smoother than fixed windows, low memory
- **Example**: 70% of current minute + 30% of previous minute

### Sliding Window Log
- Store timestamp of every request
- On new request: remove expired timestamps, count remaining
- Most accurate but highest memory usage

### Fixed Window Counter
- Count requests in fixed time intervals (e.g., per minute)
- Simple but allows bursts at window boundaries
- **Problem**: 100 req/min limit → 200 requests in 2 seconds spanning window boundary

## Distributed Rate Limiting

The hard part. Options:
- **Centralized counter** (Redis INCR + TTL): Simple, adds latency per request
- **Local counters + sync**: Each node tracks locally, periodically syncs. Less accurate, faster.
- **Sticky sessions**: Route same client to same node. Simplest but limits load balancing.

## Where to Rate Limit

| Level | Scope |
|-------|-------|
| API Gateway | Per-client, per-API |
| Application | Per-user, per-endpoint |
| Infrastructure | Per-IP (WAF, NGINX) |

## Response

Return **429 Too Many Requests** with `Retry-After` header and `X-RateLimit-Remaining` for client awareness.
