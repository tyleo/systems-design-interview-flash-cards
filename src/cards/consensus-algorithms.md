# Consensus Algorithms

Protocols for distributed nodes to agree on a single value, even with failures. Foundation for leader election, distributed locks, and replicated state machines.

## Raft (Most Common in Practice)

Designed to be understandable. Used by etcd, Consul, CockroachDB, TiKV.

1. **Leader Election**: Followers that don't hear heartbeats become candidates, request votes
2. **Log Replication**: Leader receives writes, replicates to followers, commits on majority ack
3. **Safety**: Only nodes with the most up-to-date log can win elections

**Key properties**: Leader-based, majority quorum (N/2+1), term numbers prevent stale leaders. Tolerates F failures with 2F+1 nodes.

## Paxos

The original consensus algorithm. Correct but famously hard to implement.
- Roles: Proposer, Acceptor, Learner. Two phases: Prepare → Accept.
- Multi-Paxos optimizes for repeated consensus. Used by Google Chubby, Spanner.

## 2PC (Two-Phase Commit)

Distributed commit protocol: Coordinator asks "can you commit?" → all vote → commit or abort.

| | 2PC | Raft/Paxos |
|---|-----|------------|
| **Purpose** | Distributed transactions | State machine replication |
| **Failure tolerance** | Blocks if coordinator fails | Tolerates minority failures |
| **Availability** | Low (blocking) | High (leader election) |

## Where Consensus Is Used

| System | Algorithm | Purpose |
|--------|-----------|---------|
| **etcd** | Raft | K8s config, service discovery |
| **ZooKeeper** | ZAB (Paxos-like) | Distributed coordination |
| **CockroachDB** | Raft | Distributed SQL replication |
| **Spanner** | Multi-Paxos + TrueTime | Global distributed database |

## Interview Tip

Know Raft well: leader election via majority vote, log replication, 2F+1 nodes for F failures. Mention etcd/ZooKeeper as standard coordination building blocks. Know 2PC's blocking problem and why Raft/Paxos are preferred for availability.
