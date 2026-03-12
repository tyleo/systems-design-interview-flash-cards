# SQL vs NoSQL

One of the most common trade-off discussions in system design interviews.

## SQL (Relational Databases)

**Examples**: PostgreSQL, MySQL, SQL Server, Oracle

- **Schema**: Fixed schema, predefined tables and columns
- **Query language**: SQL (powerful JOINs, aggregations, subqueries)
- **Consistency**: ACID transactions by default
- **Scaling**: Primarily vertical; horizontal via read replicas + sharding (complex)
- **Data model**: Normalized (minimize duplication)

## NoSQL Categories

| Type | Example | Best For |
|------|---------|----------|
| Key-Value | Redis, DynamoDB | Caching, sessions, simple lookups |
| Document | MongoDB, CouchDB | Flexible schema, nested objects |
| Wide-Column | Cassandra, HBase | Write-heavy, time-series, IoT |
| Graph | Neo4j, Neptune | Relationships (social networks, recommendations) |

## Decision Framework

| Choose SQL When | Choose NoSQL When |
|----------------|-------------------|
| Data has clear relationships | Schema is flexible / evolving |
| Need complex queries / JOINs | Access patterns are simple (key lookups) |
| Need strong consistency / transactions | Need massive horizontal scale |
| Data integrity is critical | Write throughput is very high |
| Reporting / analytics needed | Low-latency reads at scale |

## It's Not Either/Or

Most real systems use **both**:
- PostgreSQL for transactional data (orders, users)
- Redis for caching and sessions
- Elasticsearch for search
- Cassandra or DynamoDB for high-write-volume data
- S3 for blob storage

## Key Interview Point

Start with the access patterns: "How will the data be queried?" drives the choice more than the data structure itself. Design your schema around queries (especially for NoSQL).
