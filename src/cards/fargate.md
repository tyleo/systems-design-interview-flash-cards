# AWS Fargate

Serverless compute engine for containers. No infrastructure to manage — just define your task and run it.

## Resource Limits

| vCPU | Memory Options |
|------|---------------|
| 0.25 | 0.5, 1, 2 GB |
| 0.5 | 1–4 GB |
| 1 | 2–8 GB |
| 2 | 4–16 GB |
| 4 | 8–30 GB |

## When to Use

- Containerized services that run continuously
- Tasks that need >15 min or >10 GB memory (Lambda limits)
- Predictable per-task pricing without managing instances
- Microservices that don't need GPU or custom OS kernels
