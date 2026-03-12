# Consensus Algorithms

Protocols that allow distributed nodes to agree on a single value, even in the presence of failures. Foundation for leader election, distributed locks, and replicated state machines.

## Why Consensus?

In a distributed system, nodes can crash, messages can be delayed or lost, and clocks can drift. Consensus algorithms ensure all non-faulty nodes agree on the same value despite these failures.

## Raft (Most Common in Practice)

Designed to be understandable. Used by etcd, Consul, CockroachDB, TiKV.

### How It Works

1. **Leader Election**: Nodes are Follower, Candidate, or Leader. If a follower doesn't hear from the leader (heartbeat timeout), it becomes a candidate and requests votes.
2. **Log Replication**: Leader receives client requests, appends to its log, replicates to followers. Once a majority confirms, entry is **committed**.
3. **Safety**: Only nodes with the most up-to-date log can win elections.

### Key Properties
- **Leader-based**: All writes go through the leader
- **Majority quorum**: Needs (N/2)+1 nodes to agree
- **Term numbers**: Monotonically increasing, prevent stale leaders
- Tolerates **F failures** with **2F+1 nodes** (e.g., 3 nodes survive 1 failure, 5 survive 2)

## Paxos

The original consensus algorithm. Correct but famously difficult to understand and implement.

- **Roles**: Proposer, Acceptor, Learner
- **Two phases**: Prepare (promise) → Accept (commit)
- Multi-Paxos optimizes for repeated consensus (leader skips prepare phase)
- Used by Google Chubby, Spanner (modified)

## Two-Phase Commit (2PC)

Not a consensus algorithm per se, but a distributed commit protocol for transactions.

```
Phase 1 (Prepare):  Coordinator → all participants: "Can you commit?"
                     Participants: "Yes" (vote commit) or "No" (vote abort)

Phase 2 (Commit):   If all voted yes: Coordinator → "Commit"
                     If any voted no:  Coordinator → "Abort"
```

| Property | 2PC | Raft/Paxos |
|----------|-----|------------|
| **Purpose** | Distributed transactions | State machine replication |
| **Failure tolerance** | Blocks if coordinator fails | Tolerates minority failures |
| **Availability** | Low (blocking protocol) | High (leader election) |
| **Use case** | Cross-database transactions | Distributed storage, config |

## Three-Phase Commit (3PC)

Adds a "pre-commit" phase to 2PC to reduce blocking. Rarely used in practice — Raft/Paxos preferred.

## Byzantine Fault Tolerance (BFT)

Handles **malicious** nodes (not just crashed ones). Requires 3F+1 nodes to tolerate F Byzantine failures.

- **PBFT** (Practical BFT): Used in some blockchain systems
- Much more expensive than crash-fault-tolerant protocols
- Not needed in most system design scenarios (trust your own servers)

## Where Consensus Is Used

| System | Algorithm | Purpose |
|--------|-----------|---------|
| **etcd** | Raft | Kubernetes config, service discovery |
| **ZooKeeper** | ZAB (Paxos-like) | Distributed coordination, leader election |
| **Consul** | Raft | Service mesh, health checking |
| **CockroachDB** | Raft | Distributed SQL replication |
| **Google Spanner** | Multi-Paxos + TrueTime | Global distributed database |

## Interview Tip

Know Raft well — it's the most practical consensus algorithm. Understand: leader election via majority vote, log replication, and that you need 2F+1 nodes to tolerate F failures. When asked about distributed coordination, mention etcd/ZooKeeper as the standard building blocks. Know 2PC's blocking problem and why Raft/Paxos are preferred for availability.
