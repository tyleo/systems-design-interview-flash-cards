# Horizontal vs Vertical Scaling

Two fundamental approaches to handling increased load.

## Vertical Scaling (Scale Up)

Add more power to an existing machine (CPU, RAM, disk, network).

**Pros:**
- Simple — no code or architecture changes
- No distributed systems complexity
- Works well for databases (single-node consistency)

**Cons:**
- **Hard ceiling**: Largest AWS instance is ~24 TB RAM, 448 vCPUs
- **Single point of failure**: One machine goes down, everything goes down
- **Expensive**: Costs grow non-linearly (2x CPU ≠ 2x price, often more)
- **Downtime for upgrades**: Usually requires restart

## Horizontal Scaling (Scale Out)

Add more machines and distribute the load.

**Pros:**
- **No theoretical ceiling**: Add machines as needed
- **Fault tolerant**: One machine fails, others continue
- **Cost-effective**: Use many cheap commodity machines
- **Incremental**: Add capacity gradually

**Cons:**
- Distributed systems complexity (network failures, consistency, coordination)
- Need load balancing, service discovery, data partitioning
- Some operations are hard to distribute (transactions, JOINs)

## AWS Auto Scaling

- **EC2 Auto Scaling Groups**: Automatically add/remove EC2 instances
- **Target Tracking**: Maintain a target metric (e.g., 60% CPU)
- **Step Scaling**: Define scaling actions at metric thresholds
- **Scheduled Scaling**: Scale for known patterns (e.g., business hours)
- **Predictive Scaling**: ML-based forecasting of traffic patterns

## What Scales How

| Component | Vertical | Horizontal |
|-----------|----------|-----------|
| Web/API servers | Easy | Easy (stateless + LB) |
| Relational DBs | Common first step | Hard (read replicas, sharding) |
| NoSQL DBs | Supported | Built for it (Cassandra, DynamoDB) |
| Caches | Easy (bigger node) | Easy (cluster mode) |
| Message queues | Limited | Built for it (Kafka partitions) |

## Interview Approach

"Start vertical, plan for horizontal." Scale up until you hit limits, then scale out the components that need it most. Not everything needs to scale horizontally on day one.
