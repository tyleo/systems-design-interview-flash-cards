# Back-of-Envelope Estimation

Quick math to validate design decisions. Interviewers want to see you reason about scale.

## Powers of 2 (Storage)

| Power | Value | Name |
|-------|-------|------|
| 2^10 | ~1 Thousand | 1 KB |
| 2^20 | ~1 Million | 1 MB |
| 2^30 | ~1 Billion | 1 GB |
| 2^40 | ~1 Trillion | 1 TB |
| 2^50 | ~1 Quadrillion | 1 PB |

## Time Conversions

| Unit | Seconds |
|------|---------|
| 1 day | ~86,400 ≈ **~10^5** |
| 1 month | ~2,600,000 ≈ **~2.5 × 10^6** |
| 1 year | ~31,500,000 ≈ **~3 × 10^7** |

## Quick Traffic Math

**Example**: 100M daily active users, each makes 10 requests/day

- Total daily requests: 100M × 10 = **1 billion/day**
- Requests per second: 1B / 86,400 ≈ **~12,000 RPS**
- Peak (2-3x average): **~25,000-36,000 RPS**

## Quick Storage Math

**Example**: 500M users, each stores 1 KB profile

- Total storage: 500M × 1 KB = **500 GB**
- With 3x replication: **1.5 TB**

**Example**: 1M photos/day, 2 MB average

- Daily: 1M × 2 MB = **2 TB/day**
- Yearly: 2 TB × 365 = **730 TB/year**

## Bandwidth Math

- 1 Gbps = ~125 MB/s
- Serving 10,000 req/sec × 100 KB each = **1 GB/sec = 8 Gbps**

## Useful Approximations

| Metric | Rough Number |
|--------|-------------|
| Seconds in a day | **~100K** (86,400) |
| 1 million seconds | **~11.5 days** |
| 1 billion seconds | **~31.7 years** |
| Characters in a tweet | 280 ≈ **~300 bytes** |
| Average web page size | **~2-3 MB** |
| Average image size | **~200 KB - 2 MB** |
| 1 min of HD video | **~100-150 MB** |

## Interview Tip

Round aggressively — the goal is order-of-magnitude correctness, not precision. Say "roughly 10K RPS" not "11,574 RPS". Show your reasoning clearly.
