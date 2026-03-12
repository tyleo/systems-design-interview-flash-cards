# EC2 vs AWS Batch

Traditional compute options for workloads needing full control or batch processing.

## Comparison

| Property | EC2 | AWS Batch |
|----------|-----|-----------|
| Max duration | Unlimited | Unlimited |
| Scaling unit | Per instance | Per job |
| Scale-to-zero | No | Yes |
| Cold start | N/A (always on) | Minutes (queue + provision) |
| Pricing | Per instance-hour | Per instance-hour |
| GPU | Yes | Yes |
| OS access | Full | Full |

## When to Use EC2 (with Auto Scaling)

- Full control needed (custom kernels, GPU, specific hardware)
- Long-running, high-throughput workloads
- Cost optimization via Reserved/Spot instances
- Persistent processes (databases, ML inference servers)
- **Avoid when**: Want zero infrastructure management

## When to Use AWS Batch

- Batch processing jobs (ETL, simulations, ML training)
- Jobs that queue up and run in bulk
- Need Spot instance cost savings for interruptible work
- **Avoid when**: Need real-time response

## Cost Comparison (24/7 at 1 vCPU, 2 GB RAM)

- **EC2 On-Demand**: ~$30-35/month
- **EC2 Spot**: ~$10-15/month
- **EC2 Reserved (1yr)**: ~$20/month
