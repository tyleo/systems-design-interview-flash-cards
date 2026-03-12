# AWS DynamoDB

Fully managed, serverless NoSQL key-value and document database by AWS.

## Key Limits

| Resource | Limit |
|----------|-------|
| Max item size | **400 KB** |
| Max partition throughput | **3,000 RCU / 1,000 WCU** per partition |
| GSIs per table | **20** (can request increase) |
| LSIs per table | **5** (must be created at table creation) |
| LSI item collection size | **10 GB** per partition key value |

## Capacity Modes

- **On-Demand**: Auto-scales, pay per request. Good for unpredictable traffic.
- **Provisioned**: Set RCU/WCU manually. Cheaper for predictable workloads. Supports auto-scaling.

## Keys & Indexes

- **Partition Key**: Determines which partition stores the item. Must be chosen for even distribution.
- **Sort Key**: Optional. Enables range queries within a partition.
- **GSI (Global Secondary Index)**: Different partition key. Separate throughput. Eventually consistent. No size limit.
- **LSI (Local Secondary Index)**: Same partition key, different sort key. Shares table throughput. Strongly consistent option. 10GB limit.

## Design Principles

- Design for **access patterns first** (not entity relationships)
- Use **single-table design** to minimize requests
- Avoid hot partitions (uneven key distribution)
- GSI back-pressure can throttle base table writes

## When to Use

- Serverless architectures (pairs with Lambda)
- Key-value lookups with known access patterns
- High scale with predictable query patterns
- Global tables for multi-region replication

## When NOT to Use

- Complex queries with JOINs
- Ad-hoc analytical queries
- Transactions spanning many items (limited to 25 items / 4MB)
