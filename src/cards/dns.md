# DNS (Domain Name System)

Translates human-readable domain names (e.g., `example.com`) into IP addresses.

## Resolution Chain

```
Browser Cache → OS Cache → Recursive Resolver → Root Server → TLD Server → Authoritative Server
```

1. **Browser cache**: Checks local cache first
2. **OS cache**: Checks system-level DNS cache
3. **Recursive resolver**: ISP or configured resolver (e.g., 8.8.8.8)
4. **Root server**: Directs to TLD server (13 root server clusters globally)
5. **TLD server**: Directs to authoritative server for `.com`, `.org`, etc.
6. **Authoritative server**: Returns the actual IP address

## Key Record Types

| Record | Purpose | Example |
|--------|---------|---------|
| A | Maps domain → IPv4 | `example.com → 93.184.216.34` |
| AAAA | Maps domain → IPv6 | `example.com → 2606:2800:...` |
| CNAME | Alias to another domain | `www.example.com → example.com` |
| MX | Mail server | `example.com → mail.example.com` |
| NS | Nameserver for the domain | `example.com → ns1.example.com` |
| TXT | Arbitrary text (SPF, verification) | `v=spf1 include:...` |

## TTL (Time-to-Live)

- Specifies how long (seconds) a DNS record can be cached
- **Low TTL** (60-300s): Faster propagation of changes, more DNS queries
- **High TTL** (3600-86400s): Fewer queries, slower updates
- Trade-off: Freshness vs. DNS query volume

## DNS in System Design

- **Global load balancing**: Route users to nearest datacenter via geographic DNS
- **Failover**: Change DNS to point to backup on failure (limited by TTL)
- **Service discovery**: Internal DNS for microservices (e.g., Consul, AWS Route 53)

## Gotcha

DNS is a potential single point of failure. DDoS attacks on DNS providers (like the 2016 Dyn attack) can take down large portions of the internet. Mitigation: multiple DNS providers, long TTLs for critical records.
