# Lambda vs Fargate

Two serverless compute models with different trade-offs.

## Comparison

| Property | Lambda | Fargate |
|----------|--------|---------|
| Max duration | **15 min** | Unlimited |
| Max memory | 10 GB | 30 GB |
| Scaling unit | Per invocation | Per task |
| Scale-to-zero | Yes | Near-zero |
| Cold start | 100ms-1s | ~30-60s |
| Pricing | Per request + ms | Per vCPU-sec + GB-sec |
| GPU | No | Limited |
| OS access | No | No |

## When to Use Lambda

- Event-driven, short tasks (<15 min)
- Spiky/unpredictable traffic
- Glue between AWS services (S3 → Lambda → DynamoDB)
- API endpoints with moderate latency tolerance
- **Avoid when**: Long-running, GPU, persistent connections, high sustained throughput

## When to Use Fargate

- Containerized services running continuously
- Tasks exceeding Lambda limits (time, memory)
- Microservices that don't need GPU or custom OS
- Predictable per-task pricing without managing instances
- **Avoid when**: Need GPU, very cost-sensitive at high scale (EC2 cheaper)

## Cost Comparison (24/7 at 1 vCPU, 2 GB RAM)

- **Lambda**: Most expensive (per-ms billing adds up)
- **Fargate**: ~$30-40/month

Lambda wins on low/spiky traffic. Fargate wins on sustained workloads.
