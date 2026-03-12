# Reverse Proxy

A server that sits in front of backend servers, intercepting client requests.

## What It Does

```
Client → Reverse Proxy → Backend Server(s)
```

Clients only see the proxy's IP; backend infrastructure is hidden.

## Key Benefits

| Benefit | How |
|---------|-----|
| **Security** | Hides backend IPs, blocks malicious traffic |
| **SSL termination** | Handles HTTPS encryption/decryption, backends use HTTP |
| **Load balancing** | Distributes requests across multiple backends |
| **Caching** | Caches responses to reduce backend load |
| **Compression** | Compresses responses (gzip/brotli) before sending to client |
| **DDoS protection** | Rate limiting, IP blocking, connection limits |
| **Flexibility** | Change backends without clients knowing |

## Forward Proxy vs Reverse Proxy

| | Forward Proxy | Reverse Proxy |
|--|--------------|---------------|
| Sits in front of | Clients | Servers |
| Protects | Client identity | Server identity |
| Use case | Corporate firewall, VPN | Load balancing, security |
| Who configures | Client | Server admin |

## Common Implementations

| Tool | Notes |
|------|-------|
| **NGINX** | Most popular. Web server + reverse proxy + LB |
| **HAProxy** | High-performance TCP/HTTP load balancer |
| **Envoy** | Modern, designed for microservices (sidecar proxy) |
| **AWS ALB** | Managed Layer 7 reverse proxy |
| **Cloudflare** | CDN + reverse proxy + DDoS protection |

## Interview Tip

Most Layer 7 load balancers (NGINX, ALB) are also reverse proxies. In interviews, you can treat them as the same component and mention both roles.
