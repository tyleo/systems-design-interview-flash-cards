# AWS Aurora

AWS's cloud-native relational DB. Compatible with PostgreSQL and MySQL.

## Key Advantages Over Standard RDS

- **Shared storage layer**: 6 copies across 3 AZs. No replication lag for reads.
- **Up to 15 read replicas** with sub-10ms replica lag
- **Auto-scaling storage**: 10 GB → 128 TB, grows automatically
- **5x throughput** of MySQL, 3x of PostgreSQL (AWS claims)
- **Failover in <30 seconds**: Promotes a read replica automatically
- **Global Database**: Cross-region replication with <1 second lag

## Aurora Serverless

- Auto-scales compute (ACUs) based on load
- Scales to zero when idle (v2 scales down but not to zero by default)
- Good for: Intermittent/unpredictable workloads, dev/test environments
- Not ideal for: Sustained high-throughput production workloads

## When to Use

| Use Case | Choice |
|----------|--------|
| High availability + read scale | Aurora |
| Multi-region | Aurora Global Database |
| Serverless / bursty workloads | Aurora Serverless v2 |
