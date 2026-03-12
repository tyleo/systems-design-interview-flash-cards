# AWS Route 53

AWS's managed DNS service with advanced routing, health checks, and domain registration.

## Routing Policies

| Policy | How It Works | Use Case |
|--------|-------------|----------|
| **Simple** | Returns one or more IPs, no logic | Single resource |
| **Weighted** | Distribute traffic by weight (e.g., 70/30) | A/B testing, gradual rollouts |
| **Latency-based** | Route to region with lowest latency | Multi-region apps |
| **Geolocation** | Route based on user's geographic location | Region-specific content, compliance |
| **Geoproximity** | Route based on geographic distance + bias | Fine-tuned geographic routing |
| **Failover** | Primary/secondary with health checks | Disaster recovery |
| **Multi-value** | Return multiple healthy IPs | Simple load distribution with health checks |
| **IP-based** | Route based on client IP ranges | Known client network routing |

## Health Checks

- Route 53 probes endpoints every **30 seconds** (or 10 seconds for fast checks)
- Monitors: HTTP/HTTPS endpoints, TCP connections, CloudWatch alarms
- **Failover**: Automatically removes unhealthy records from DNS responses
- Can combine with latency/weighted routing for resilient multi-region setups

## Key Features

- **Alias Records**: AWS-specific record type that maps to AWS resources (ALB, CloudFront, S3) with no extra charge for queries
- **DNSSEC**: Signing for domain validation
- **Traffic Flow**: Visual editor for complex routing rules
- **Private Hosted Zones**: DNS resolution within a VPC

## Common Multi-Region Pattern

```
Route 53 (latency-based routing)
    ├── us-east-1: ALB → ECS/EC2
    └── eu-west-1: ALB → ECS/EC2
```

Each region has health checks. If one region fails, traffic routes to the healthy region.

## Key Limits

| Property | Value |
|----------|-------|
| Hosted zones per account | 500 |
| Records per hosted zone | 10,000 |
| Health checks per account | 200 |
| DNS query cost | $0.40 per million queries (standard) |
