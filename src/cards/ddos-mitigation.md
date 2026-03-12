# DDoS Mitigation

Strategies for protecting systems against Distributed Denial of Service attacks.

## Types of DDoS Attacks

| Layer | Attack Type | Target | Example |
|-------|------------|--------|---------|
| **L3/L4** (Network) | Volumetric | Bandwidth, connections | UDP flood, SYN flood |
| **L7** (Application) | Application | CPU, memory, DB | HTTP flood, slowloris |

**L7 attacks are hardest** — they look like legitimate traffic.

## Defense-in-Depth

Internet → CDN/Edge (absorb volumetric) → WAF (filter L7) → Load Balancer (connection limits) → API Gateway (rate limit)

## Mitigation by Layer

**Network (L3/L4):**
- **Anycast**: Distribute traffic across global PoPs
- **SYN cookies**: Stateless SYN-ACK handling prevents connection table exhaustion
- **Rate limiting at edge**: Drop traffic exceeding threshold per IP

**Application (L7):**
- **WAF rules**: Block attack patterns (SQLi, XSS, bot signatures)
- **Rate limiting**: Per-IP, per-user, per-API-key limits
- **CAPTCHA / challenge**: Distinguish humans from bots
- **Geo-blocking**: Block traffic from regions you don't serve

**Connections:**
- Max connections per IP at load balancer
- Aggressive timeouts for idle connections (defeats slowloris)

## AWS DDoS Stack

| Service | What It Does |
|---------|-------------|
| **Shield Standard** | Free, automatic L3/L4 protection |
| **Shield Advanced** | DDoS response team, cost protection |
| **CloudFront** | Absorbs volumetric attacks at edge |
| **WAF** | Rule-based L7 filtering, rate limiting |

## Interview Tip

For any public-facing system, mention DDoS protection. Key layers: CDN/edge for volumetric absorption, WAF for L7 filtering, rate limiting at API gateway. L7 attacks are hardest because they mimic legitimate traffic.
