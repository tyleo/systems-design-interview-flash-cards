# Quorum Systems

Technique for ensuring consistency in replicated data by requiring a minimum number of nodes to agree on reads and writes.

## Core Idea

With N replicas, require:
- **W** nodes to acknowledge a write (write quorum)
- **R** nodes to respond to a read (read quorum)

**Rule**: As long as **W + R > N**, reads are guaranteed to see the latest write (at least one node overlaps).

## Common Configurations

| Config | W | R | N | Trade-off |
|--------|---|---|---|-----------|
| **Strong consistency** | N/2+1 | N/2+1 | 3 or 5 | W=2, R=2: balanced read/write |
| **Write-heavy** | 1 | N | 3 | Fast writes, slow reads (must read all) |
| **Read-heavy** | N | 1 | 3 | Slow writes (all must ack), fast reads |
| **DynamoDB default** | 2 | 2 | 3 | Majority quorum |

## How Reads See Latest Write

```
N=3, W=2, R=2

Write "X=5" → Node A ✓, Node B ✓ (W=2 satisfied), Node C (stale, X=3)

Read X → Node A (X=5), Node C (X=3) → R=2 satisfied
         Return highest version → X=5 ✓
```

Since W+R=4 > N=3, at least one node in the read set has the latest write.

## Sloppy Quorums & Hinted Handoff

When some nodes are unreachable, a **sloppy quorum** uses nearby substitute nodes to meet the quorum requirement.

- Write goes to available nodes (may not be the designated replicas)
- **Hinted handoff**: Substitute node stores the write with a "hint" to forward it when the original node recovers
- Improves **availability** but weakens consistency guarantees
- Used by: DynamoDB, Cassandra, Riak

## Read Repair

When a read detects stale data on some replicas:
1. Return the latest value to the client
2. In the background, update stale replicas with the latest value

This is **passive** repair — only fixes data that's actually read.

## Anti-Entropy (Active Repair)

Background process that continuously compares replicas and resolves differences:
- **Merkle trees**: Hash tree of data — efficiently find which ranges differ
- Cassandra's `nodetool repair` uses Merkle trees
- Runs periodically to fix data that read-repair missed

## Quorums in Practice

| System | N | W | R | Notes |
|--------|---|---|---|-------|
| **Cassandra** | Configurable | `QUORUM` = N/2+1 | `QUORUM` = N/2+1 | Per-query consistency level |
| **DynamoDB** | 3 | 2 | 2 (strong) or 1 (eventual) | Consistent reads optional |
| **Riak** | 3 | 2 | 2 | Tunable per-request |
| **ZooKeeper** | 2F+1 | F+1 | F+1 | Raft-based, automatic |

## Limitations

- **Quorum ≠ linearizability**: Even with W+R > N, concurrent writes can create conflicts (need conflict resolution — LWW, vector clocks, CRDTs)
- **Latency**: Quorum reads/writes are as slow as the slowest node in the quorum
- **Network partitions**: May not be able to form a quorum → unavailable (CP behavior)

## Interview Tip

Know the formula W+R > N and what it guarantees. Be able to explain the read-heavy vs write-heavy trade-off. Mention sloppy quorums when discussing availability during network partitions. Key insight: quorums give **tunable consistency** — you choose the trade-off per operation.
