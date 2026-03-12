# CAP Theorem

A distributed system can only guarantee **two of three** properties simultaneously:

- **Consistency**: Every read receives the most recent write
- **Availability**: Every request receives a response (not guaranteed to be most recent)
- **Partition Tolerance**: System continues operating despite network partitions

## Key Insight

Network partitions **will** happen in distributed systems, so the real choice is between **CP** (consistency + partition tolerance) and **AP** (availability + partition tolerance).

## When to Choose What

| Choose CP | Choose AP |
|-----------|-----------|
| Banking / financial transactions | Social media feeds |
| Inventory / booking systems | DNS |
| Leader election | Caching layers |

## Examples

- **CP**: HBase, MongoDB (default), Redis (single node), Zookeeper
- **AP**: Cassandra, DynamoDB (default), CouchDB

## Common Pitfall

CAP "consistency" ≠ ACID "consistency". CAP consistency means linearizability (all nodes see the same data at the same time). ACID consistency means transactions leave the database in a valid state.
