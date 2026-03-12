# Consistent Hashing

Distributed hashing technique that minimizes data movement when nodes are added or removed.

## The Problem

With simple modulo hashing (`hash(key) % N`), adding 1 server to a 10-server cluster requires moving ~90% of data. With consistent hashing, only ~10% moves.

## How It Works

1. Hash both **keys** and **servers** onto a circular ring (0 to 2^32)
2. Each key is assigned to the **first server clockwise** from its position
3. When a server is added/removed, only keys between it and its predecessor are affected

## Virtual Nodes (VNodes)

**Problem**: With few physical nodes, distribution is uneven.
**Solution**: Map each physical node to multiple positions (virtual nodes) on the ring.

- Typically 100-200 virtual nodes per physical node
- Provides more uniform distribution
- Allows heterogeneous hardware (more vnodes for stronger servers)

## Where It's Used

- **Cassandra**: Partition assignment across nodes
- **DynamoDB**: Key-to-partition mapping
- **Redis Cluster**: Hash slots (16,384 slots mapped to nodes)
- **CDNs**: Content-to-edge-server mapping (e.g., Akamai)
- **Memcached**: Client-side key routing

## Interview Tip

Senior candidates are expected to discuss virtual nodes unprompted. Know that only `K/N` keys need redistribution (K = total keys, N = number of nodes).
