# AWS Lambda

Serverless compute service. Runs code in response to events without managing servers.

## Key Limits

| Resource | Limit |
|----------|-------|
| Max execution time | **15 minutes** (900 sec) |
| Memory | **128 MB – 10,240 MB** (CPU scales proportionally) |
| Deployment package (ZIP) | **50 MB** (250 MB unzipped) |
| Container image | **10 GB** |
| Payload (sync invocation) | **6 MB** |
| Payload (async invocation) | **256 KB** |
| Default concurrency | **1,000** per region (soft limit, can increase) |
| Burst concurrency | **3,000** (hard limit, cannot increase) |
| Ephemeral storage (`/tmp`) | **512 MB – 10,240 MB** |

## Cold Starts

- Occur when Lambda must initialize a new execution environment
- Happen in **<1% of invocations** typically
- Duration: **100ms to >1 second** (depends on runtime + package size)
- **Mitigation**: Provisioned Concurrency (pre-warmed instances), smaller packages, keep dependencies lean

## Invocation Models

| Model | Behavior | Example Trigger |
|-------|----------|----------------|
| Synchronous | Caller waits for response | API Gateway, ALB |
| Asynchronous | Event queued, caller gets 202 | S3, SNS, EventBridge |
| Event Source Mapping | Lambda polls source | SQS, Kinesis, DynamoDB Streams |

## When to Use Lambda

- Event-driven processing (S3 uploads, DB changes, API calls)
- Short-duration tasks (<15 min)
- Unpredictable / spiky traffic
- Glue between AWS services

## When NOT to Use Lambda

- Long-running processes (>15 min) → use ECS/Fargate
- GPU workloads → use EC2/SageMaker
- High-throughput, latency-sensitive workloads where cold starts matter
- Workloads needing persistent connections (WebSockets are tricky)
