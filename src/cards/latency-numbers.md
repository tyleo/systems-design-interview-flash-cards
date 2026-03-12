# Latency Numbers Every Engineer Should Know

You don't need exact numbers — build intuition for **relative differences** (orders of magnitude).

## Hardware Latency

| Operation | Time | Order of Magnitude |
|-----------|------|--------------------|
| L1 cache reference | ~1 ns | nanoseconds |
| L2 cache reference | ~4 ns | nanoseconds |
| Mutex lock/unlock | ~17 ns | nanoseconds |
| Main memory (RAM) reference | ~100 ns | nanoseconds |
| SSD random read | ~16 μs | microseconds |
| HDD disk seek | ~3 ms | milliseconds |

## Network Latency

| Operation | Time |
|-----------|------|
| Within same availability zone | **< 1 ms** |
| Cross-AZ (same region) | **1-2 ms** |
| Same datacenter round trip | **~0.5 ms** |
| Cross-region (e.g., US-East ↔ US-West) | **~50-80 ms** |
| Intercontinental (NY ↔ London) | **~80 ms** |
| Intercontinental (CA ↔ Netherlands) | **~150 ms** |

## Service Latency

| Operation | Time |
|-----------|------|
| Redis cache hit | **~1 ms** |
| Typical DB query | **20-50 ms** |
| S3 GET | **~50-200 ms** |

## Throughput Rules of Thumb

| System | Throughput |
|--------|-----------|
| Single PostgreSQL node | **~50K TPS** |
| Redis (single node) | **~100K+ ops/sec** |
| Kafka (single broker) | **~1M messages/sec** |
| Single API server | **~1K-10K req/sec** (depends on work per request) |

## Modern AWS Instance Capabilities

| Resource | High-End Instance |
|----------|-------------------|
| RAM | Up to **24 TB** |
| Local SSD | Up to **60 TB** |
| Local HDD | Up to **336 TB** |
| Network | **25-100+ Gbps** |

## Key Insight

Modern hardware is far more powerful than many textbooks assume. A single well-configured PostgreSQL instance can handle more than most startups will ever need. Don't over-shard or over-distribute prematurely.
