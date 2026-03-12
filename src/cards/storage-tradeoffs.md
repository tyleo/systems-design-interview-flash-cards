# Storage Tradeoffs: Object vs Block vs File

Different storage types for different access patterns.

## Comparison

| Property | Object Storage (S3) | Block Storage (EBS) | File Storage (EFS) |
|----------|---------------------|--------------------|--------------------|
| Access | HTTP API (GET/PUT) | Mounted as disk | Mounted as NFS |
| Unit | Objects (files + metadata) | Fixed-size blocks | Files in directory tree |
| Modify | Replace entire object | Modify bytes in-place | Modify files in-place |
| Latency | ~50-200ms | ~1-2ms (SSD) | ~1-10ms |
| Throughput | Very high (parallel GETs) | High (attached to one instance) | Moderate (shared) |
| Scale | **Effectively unlimited** | Up to 64 TB per volume | Petabyte-scale |
| Sharing | Any number of readers | **One EC2 instance** (or multi-attach) | **Multiple EC2 instances** |
| Cost | Cheapest per GB | Moderate | Most expensive per GB |
| Durability | 99.999999999% (11 9s) | 99.999% | 99.999999999% |

## When to Use Each

### Object Storage (S3)
- Images, videos, static assets
- Backups, archives, data lakes
- Any data accessed via HTTP (CDN origin)
- Write-once, read-many pattern

### Block Storage (EBS)
- Database storage (PostgreSQL, MySQL data files)
- Boot volumes for EC2
- Any workload needing low-latency random I/O
- Transactional data requiring in-place modification

### File Storage (EFS)
- Shared file systems across multiple servers
- Content management systems
- Home directories, media processing workflows
- Legacy applications expecting POSIX file system

## Key Decision Flow

```
Need to share across many services via HTTP?  → S3
Need low-latency disk for one server?          → EBS
Need shared file system across servers?        → EFS
```

## EBS Volume Types

| Type | Use Case | IOPS |
|------|----------|------|
| gp3 (General Purpose SSD) | Most workloads | Up to 16,000 |
| io2 (Provisioned IOPS SSD) | Databases needing consistent I/O | Up to 256,000 |
| st1 (Throughput HDD) | Big data, log processing | Up to 500 |
| sc1 (Cold HDD) | Infrequent access, archives | Up to 250 |
