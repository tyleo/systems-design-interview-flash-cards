# AWS ECS (Elastic Container Service)

AWS-managed container orchestration. Define **tasks** (container definitions) and **services** (desired count, scaling).

## Launch Types

| | EC2 Launch Type | Fargate |
|--|----------------|---------|
| Infrastructure | You manage EC2 instances | AWS manages everything |
| Pricing | Pay for EC2 instances | Pay per task (vCPU + memory per second) |
| Control | Full OS/instance access | No host access |
| GPU support | Yes | Limited |
| Startup time | Faster (instances pre-running) | Slower (provision on demand) |

## Auto Scaling

- **Target tracking**: Scale based on CPU, memory, or custom metric
- **Step scaling**: Define scaling steps based on alarm thresholds
- **Scheduled scaling**: Scale for known traffic patterns
