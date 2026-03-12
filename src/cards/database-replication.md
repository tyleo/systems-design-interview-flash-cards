# Database Replication

Copying data across multiple database servers for availability, durability, and read scaling.

## Replication Models

### Leader-Follower (Primary-Replica)
- **One leader** handles all writes
- **Followers** replicate from leader, serve reads
- Most common pattern (PostgreSQL, MySQL, MongoDB)

| Sync Mode | Behavior | Trade-off |
|-----------|----------|-----------|
| Synchronous | Leader waits for follower ACK | Strong consistency, higher latency |
| Asynchronous | Leader doesn't wait | Lower latency, risk of stale reads |
| Semi-synchronous | Wait for 1 of N followers | Balanced approach |

### Multi-Leader (Multi-Master)
- Multiple nodes accept writes
- Must handle **write conflicts** (last-write-wins, merge, or custom resolution)
- Use case: Multi-datacenter setups, offline-capable apps

### Leaderless (Quorum-Based)
- Any node accepts reads/writes
- Uses quorum: `W + R > N` ensures consistency
  - W = write acknowledgments needed
  - R = read acknowledgments needed
  - N = total replicas
- Example: Cassandra, DynamoDB

## Replication Lag

The delay between a write on the leader and it appearing on followers.

- **Read-your-writes**: User always sees their own updates (route user's reads to leader)
- **Monotonic reads**: User doesn't see time go backward (stick user to one replica)
- **Causal consistency**: If A causes B, everyone sees A before B

## When to Use

- **Read scaling**: Route reads to replicas
- **High availability**: Failover to replica if leader dies
- **Geographic distribution**: Replicas closer to users
- **Disaster recovery**: Data survives datacenter failure
