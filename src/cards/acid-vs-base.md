# ACID vs BASE

Two competing philosophies for database consistency in distributed systems.

## ACID (Traditional RDBMS)

- **Atomicity**: Transaction either fully completes or fully rolls back
- **Consistency**: Database moves from one valid state to another
- **Isolation**: Concurrent transactions don't interfere with each other
- **Durability**: Committed transactions survive crashes

Prioritizes **correctness** over availability. Used by: PostgreSQL, MySQL, SQL Server.

## BASE (NoSQL / Distributed)

- **Basically Available**: System guarantees availability (per CAP)
- **Soft state**: State may change over time even without new input
- **Eventually consistent**: System will become consistent given enough time

Prioritizes **availability** over immediate consistency. Used by: Cassandra, DynamoDB, CouchDB.

## Trade-off Summary

| Property | ACID | BASE |
|----------|------|------|
| Consistency | Strong / immediate | Eventual |
| Availability | May sacrifice for consistency | Highly available |
| Scale | Vertical (typically) | Horizontal |
| Use case | Financial, inventory | Social, analytics, IoT |
