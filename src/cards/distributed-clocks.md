# Distributed Clocks & Ordering

Techniques for establishing order of events in distributed systems where physical clocks can't be trusted.

## The Problem

- Clocks drift (NTP synchronizes to ~1-10ms, but not perfect)
- Network delays are variable
- Two events on different machines may have identical timestamps

## Lamport Clocks (Logical Clocks)

A single counter per process. Before each event: increment. When sending: include counter. When receiving: `counter = max(local, received) + 1`.

**Limitation**: If `L(A) < L(B)`, we cannot conclude A happened before B. Only the converse holds.

## Vector Clocks

Each process maintains a vector of counters — one per process. Can detect **causal relationships** and **concurrent events**.

- A happened before B: A's vector <= B's vector (all entries <=)
- Concurrent: Neither vector dominates
- **Limitation**: Vector size grows with number of processes
- Used by: DynamoDB, Riak (for conflict detection)

## Hybrid Logical Clocks (HLC)

Combines physical timestamp with logical counter. Best of both worlds.

- Physical part for human-readable time, logical part breaks ties
- Used by: CockroachDB, YugabyteDB

## Google TrueTime

Returns a **time interval** `[earliest, latest]` instead of a single timestamp. Uses GPS + atomic clocks. Spanner **waits out the uncertainty** before committing — trades latency for correctness.

## Comparison

| Clock Type | Detects Causality | Human-Readable | Complexity |
|-----------|-------------------|----------------|------------|
| **Wall clock** | No | Yes | Simple |
| **Lamport** | Partial (one direction) | No | Simple |
| **Vector** | Full | No | O(N) space |
| **HLC** | Full | Yes | Moderate |
| **TrueTime** | Full | Yes | Special hardware |

## Interview Tip

Know Lamport clocks (simple, can't detect concurrency) vs vector clocks (detect concurrency, O(N) space). Mention HLC as the practical modern choice. Key insight: "what time did this happen?" is fundamentally hard in distributed systems.
