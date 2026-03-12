# Quorum Systems

Technique for ensuring consistency in replicated data by requiring a minimum number of nodes to agree on reads and writes.

## Core Idea

With N replicas, require W nodes to ack writes, R nodes to respond to reads. **W + R > N** guarantees reads see the latest write (at least one node overlaps).

## Common Configurations

| Config | W | R | N | Trade-off |
|--------|---|---|---|-----------|
| **Strong consistency** | N/2+1 | N/2+1 | 3 or 5 | Balanced read/write |
| **Write-heavy** | 1 | N | 3 | Fast writes, slow reads |
| **Read-heavy** | N | 1 | 3 | Slow writes, fast reads |

## Sloppy Quorums & Hinted Handoff

When nodes are unreachable, use substitute nodes. **Hinted handoff**: substitute stores the write with a "hint" to forward when the original recovers. Improves availability but weakens consistency. Used by DynamoDB, Cassandra, Riak.

## Repair Mechanisms

- **Read repair**: When a read detects stale data, update stale replicas in the background (passive)
- **Anti-entropy**: Background process compares replicas using Merkle trees, fixes divergence (active)

## Quorums in Practice

| System | W | R | Notes |
|--------|---|---|-------|
| **Cassandra** | QUORUM (N/2+1) | QUORUM | Per-query consistency level |
| **DynamoDB** | 2 | 2 (strong) or 1 (eventual) | Consistent reads optional |
| **ZooKeeper** | F+1 | F+1 | Raft-based, automatic |

## Limitations

- **Quorum != linearizability**: Concurrent writes can create conflicts (need LWW, vector clocks, or CRDTs)
- **Latency**: As slow as the slowest node in the quorum
- **Network partitions**: May not form a quorum → unavailable (CP behavior)

## Interview Tip

Know W+R > N and what it guarantees. Explain read-heavy vs write-heavy trade-offs. Mention sloppy quorums for availability during partitions. Key insight: quorums give **tunable consistency** per operation.
