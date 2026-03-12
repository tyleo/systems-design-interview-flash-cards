# Distributed Clocks & Ordering

Techniques for establishing order of events in distributed systems where physical clocks can't be trusted.

## The Problem

In a single machine, events are ordered by wall clock. In a distributed system:
- Clocks drift (NTP synchronizes to ~1-10ms, but not perfect)
- Network delays are variable
- Two events on different machines may have identical timestamps

**Question**: Did event A happen before event B?

## Lamport Clocks (Logical Clocks)

Simplest logical clock. A single counter per process.

**Rules**:
1. Before each local event: increment counter
2. When sending a message: include counter value
3. When receiving a message: `counter = max(local, received) + 1`

```
Process A:  1 → 2 → 3 ──────────→ 7
                  ↓ (send msg)      ↑ (receive msg)
Process B:      1 → 2 → 3 → 4 → 5 → 6
```

**Limitation**: If `L(A) < L(B)`, we cannot conclude A happened before B. Only the converse: if A happened before B, then `L(A) < L(B)`.

## Vector Clocks

Each process maintains a vector of counters — one per process. Can detect **causal relationships** and **concurrent events**.

**Rules**:
1. Before each local event: increment own entry
2. When sending: include full vector
3. When receiving: take element-wise max, then increment own entry

```
Process A: [1,0] → [2,0] ──────────→ [3,2]
                      ↓ (send)          ↑ (receive)
Process B:         [0,1] → [2,2] → [2,3]
```

**Comparison**:
- A happened before B: A's vector ≤ B's vector (all entries ≤)
- Concurrent: Neither vector dominates the other
- Used by: DynamoDB, Riak (for conflict detection)

**Limitation**: Vector size grows with number of processes.

## Hybrid Logical Clocks (HLC)

Combines physical timestamp with logical counter. Gets the best of both worlds.

- **Physical part**: Wall clock time (useful for humans, TTL, ordering)
- **Logical part**: Counter to break ties when physical clocks are equal
- Used by: CockroachDB, YugabyteDB

## Google TrueTime

Google's hardware-assisted clock for Spanner. Returns a **time interval** `[earliest, latest]` instead of a single timestamp.

- Uses GPS receivers + atomic clocks in each datacenter
- Uncertainty typically <7ms
- **Key property**: If `TT.now().earliest > TT.now().latest` for another event, ordering is guaranteed
- Spanner **waits out the uncertainty** before committing — trades latency for correctness

## Comparison

| Clock Type | Detects Causality | Human-Readable | Precision | Complexity |
|-----------|-------------------|----------------|-----------|------------|
| **Wall clock** | No | Yes | ~1-10ms (NTP) | Simple |
| **Lamport** | Partial (one direction) | No | Logical | Simple |
| **Vector** | Full | No | Logical | O(N) space |
| **HLC** | Full | Yes | Sub-ms | Moderate |
| **TrueTime** | Full | Yes | <7ms | Requires special hardware |

## When to Use What

| Scenario | Clock Type |
|----------|-----------|
| Log ordering within one service | Wall clock (good enough) |
| Causal ordering across services | Vector clocks or HLC |
| Conflict detection in replicated DB | Vector clocks |
| Global ordering for distributed DB | HLC or TrueTime |
| Event sourcing timestamps | HLC |

## Interview Tip

Know Lamport clocks (simple, can't detect concurrency) vs vector clocks (detect concurrency, O(N) space). Mention HLC as the practical modern choice. If discussing Google Spanner, mention TrueTime and how it waits out clock uncertainty. The key insight: in distributed systems, "what time did this happen?" is a fundamentally hard question.
