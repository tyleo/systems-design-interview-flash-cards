# AWS RDS (Relational Database Service)

Managed versions of: PostgreSQL, MySQL, MariaDB, Oracle, SQL Server.

## Key Features

| Feature | Details |
|---------|---------|
| Multi-AZ | Synchronous standby replica for failover (HA, not read scaling) |
| Read Replicas | Up to **5** (async replication) |
| Storage | EBS-backed, up to **64 TB** |
| Backups | Automated daily snapshots + transaction logs. Up to 35-day retention. |
| Encryption | At rest (KMS) and in transit (SSL/TLS) |

## Connection Management

- Use **RDS Proxy** for connection pooling (especially with Lambda)
- PostgreSQL default: 100 max connections → exhausted quickly with serverless

## When to Use

| Use Case | Choice |
|----------|--------|
| Standard RDBMS needs | RDS PostgreSQL/MySQL |
| Need Oracle/SQL Server | RDS (Aurora not available) |
