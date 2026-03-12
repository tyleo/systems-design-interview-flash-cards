# DDoS Mitigation

Strategies for protecting systems against Distributed Denial of Service attacks that overwhelm resources with malicious traffic.

## Types of DDoS Attacks

| Layer | Attack Type | Target | Example |
|-------|------------|--------|---------|
| **L3/L4** (Network/Transport) | Volumetric | Bandwidth, connections | UDP flood, SYN flood, amplification |
| **L7** (Application) | Application | CPU, memory, DB | HTTP flood, slowloris, API abuse |
| **Protocol** | State exhaustion | Connection tables | SYN flood, fragmentation |

**L7 attacks are hardest to mitigate** — they look like legitimate traffic.

## Defense-in-Depth Architecture

```
Internet → CDN/Edge (CloudFront, Cloudflare) → WAF → Load Balancer → API Gateway → Services
              ↓                                  ↓         ↓              ↓
         Absorb volumetric               Filter L7    Connection      Rate limit
         Anycast routing                 attacks      limits          per user/IP
```

## Mitigation Strategies by Layer

### Network Layer (L3/L4)

| Strategy | How It Works |
|----------|-------------|
| **Anycast** | Distribute traffic across global PoPs — absorb volume |
| **BGP blackholing** | Drop traffic to attacked IP at ISP level (sacrifices availability) |
| **SYN cookies** | Stateless SYN-ACK handling — prevent SYN flood from exhausting connection table |
| **Rate limiting at edge** | CDN/edge drops traffic exceeding threshold per IP |

### Application Layer (L7)

| Strategy | How It Works |
|----------|-------------|
| **WAF rules** | Block known attack patterns (SQLi, XSS, bot signatures) |
| **Rate limiting** | Per-IP, per-user, per-API-key request limits |
| **CAPTCHA / challenge** | Proof-of-work to distinguish humans from bots |
| **Behavioral analysis** | ML-based detection of anomalous traffic patterns |
| **Geo-blocking** | Block traffic from regions you don't serve |

### Connection Management

| Strategy | How It Works |
|----------|-------------|
| **Connection limits** | Max connections per IP at load balancer |
| **Timeout tuning** | Aggressive timeouts for idle connections (defeats slowloris) |
| **Keep-alive limits** | Max requests per connection |

## AWS DDoS Protection Stack

| Service | Layer | What It Does |
|---------|-------|-------------|
| **Shield Standard** | L3/L4 | Free, automatic, protects all AWS resources |
| **Shield Advanced** | L3/L4/L7 | Paid, DDoS response team, cost protection |
| **CloudFront** | Edge | Absorbs volumetric attacks at edge, caches responses |
| **WAF** | L7 | Rule-based filtering, rate limiting, bot control |
| **Route 53** | DNS | Anycast DNS, health checks, failover |

## Rate Limiting in Depth

| Algorithm | Best For DDoS |
|-----------|--------------|
| **Token bucket** | Smooth rate limiting, allows bursts |
| **Sliding window** | Precise rate tracking |
| **IP reputation** | Block known bad actors preemptively |
| **Adaptive** | Auto-adjust limits based on traffic patterns |

## Key Design Principles

- **Absorb at the edge**: Handle as much as possible before traffic reaches your servers
- **Fail closed**: When detection is uncertain, err toward blocking
- **Auto-scale with limits**: Scale to handle legitimate traffic, but cap maximum to prevent cost explosion
- **Monitor and alert**: Track traffic patterns, set anomaly detection alerts
- **Runbook**: Have a documented response plan before an attack happens

## Interview Tip

When designing any public-facing system, mention DDoS protection as part of the architecture. The key layers: CDN/edge for volumetric absorption, WAF for L7 filtering, rate limiting at API gateway for per-user/IP control. Know that L7 attacks are the hardest because they mimic legitimate traffic. On AWS, mention Shield + CloudFront + WAF as the standard stack.
