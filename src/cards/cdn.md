# Content Delivery Network (CDN)

Distributed network of edge servers that cache and deliver content closer to users.

## How It Works

1. User requests content (e.g., image)
2. DNS routes request to **nearest edge server**
3. If cached (**cache hit**) → serve directly (~1-50ms)
4. If not cached (**cache miss**) → fetch from origin, cache it, serve it

## Key Numbers

- Cache hit rate: **80-95%** for static content
- Latency improvement: From 100-300ms (origin) to **5-50ms** (edge)
- Global PoPs (Points of Presence): Major CDNs have 200-400+ locations

## What CDNs Serve

| Content Type | CDN? | Notes |
|-------------|------|-------|
| Static assets (JS, CSS, images) | Yes | Primary use case |
| Video / media streaming | Yes | HLS/DASH adaptive bitrate |
| API responses | Sometimes | CloudFront supports dynamic content |
| WebSocket connections | No | Persistent connections, not cacheable |

## CDN Routing Methods

- **DNS-based**: DNS resolves to nearest edge IP
- **Anycast**: Same IP announced from multiple locations; network routes to closest

## Cache Invalidation

- **TTL (Time-to-Live)**: Content expires after set duration
- **Cache busting**: Append version hash to filenames (e.g., `app.a1b2c3.js`)
- **Purge API**: Explicitly invalidate specific paths

## Major Providers

| Provider | Key Feature |
|----------|-------------|
| CloudFront | Deep AWS integration, Lambda@Edge |
| Cloudflare | DDoS protection, Workers (edge compute) |
| Akamai | Largest network, enterprise-focused |
| Fastly | Real-time purging, VCL/Wasm edge compute |

## Interview Tip

Mention CDN early when designing any system that serves static content or has global users. It's the easiest win for latency reduction.
