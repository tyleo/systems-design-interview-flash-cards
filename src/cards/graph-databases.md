# Graph Databases

Databases optimized for storing and querying highly connected data using nodes, edges, and properties.

## When Graphs Beat Relational

Relational DBs struggle with deep, variable-length relationship queries (e.g., "friends of friends of friends"). Graph databases traverse relationships in **O(1) per hop** — no JOINs, no performance cliff.

## Key Players

| Database | Type | Managed | Query Language |
|----------|------|---------|---------------|
| **Neo4j** | Property graph | Self-hosted / Aura | Cypher |
| **Amazon Neptune** | Property graph + RDF | AWS managed | Gremlin, SPARQL, openCypher |
| **DGraph** | Graph + GraphQL | Self-hosted | DQL / GraphQL |

## Neo4j

- Most popular graph database
- **Cypher** query language (intuitive pattern matching)
- **ACID compliant** with causal consistency
- Strong for: Transactional workloads, fraud detection, recommendations
- Limitation: Single-writer architecture (vertical scaling for writes)

## Amazon Neptune

- AWS fully managed, highly available (6 copies across 3 AZs)
- Supports both **property graph** (Gremlin/openCypher) and **RDF** (SPARQL)
- Good for: Knowledge graphs, identity graphs, semantic search
- Limitation: Write throughput limited by single-writer design

## Use Cases

| Use Case | Why Graph DB |
|----------|-------------|
| **Social networks** | Friend suggestions, mutual connections, influence |
| **Recommendation engines** | "Users who liked X also liked Y" |
| **Fraud detection** | Detect suspicious transaction rings/patterns |
| **Knowledge graphs** | Entity relationships, semantic search, ontologies |
| **Network topology** | IT infrastructure, dependency mapping |
| **Access control** | Role/permission inheritance traversal |

## Data Model

- **Nodes** (vertices): Entities (User, Product, Movie)
- **Edges** (relationships): Connections (FOLLOWS, PURCHASED, ACTED_IN)
- **Properties**: Key-value pairs on nodes and edges
- **Labels**: Categorize nodes (like types)

## Interview Tip

Don't reach for a graph DB by default. Use it when your core access pattern involves **traversing relationships of variable depth**. For simple foreign key lookups, PostgreSQL is fine.
