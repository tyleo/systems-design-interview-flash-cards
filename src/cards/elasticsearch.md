# Elasticsearch

Distributed search and analytics engine built on Apache Lucene. The standard choice for full-text search in system design.

## Core Concepts

- **Index**: Collection of documents (analogous to a database table)
- **Document**: JSON object stored in an index (analogous to a row)
- **Shard**: A partition of an index. Unit of scaling and parallelism.
  - **Primary shard**: Holds original data
  - **Replica shard**: Copy of a primary shard for HA and read scaling
- **Cluster**: Group of nodes working together

## Key Limits & Guidelines

| Property | Guideline |
|----------|-----------|
| Shard size | **20–40 GB** recommended |
| Shards per node | **< 20 per GB of heap** |
| Max shards per data node | **1,000** (default) |
| Max shards per frozen node | **3,000** (default) |

## When to Use

- **Full-text search**: Product search, document search, autocomplete
- **Log analytics**: ELK stack (Elasticsearch + Logstash + Kibana)
- **Metrics & monitoring**: Time-series data analysis
- **Geospatial queries**: Location-based search

## How It Fits in System Design

Elasticsearch is typically a **secondary data store** synced from a primary database:

```
Primary DB → Change Data Capture → Elasticsearch
                                       ↓
                              Search queries served here
```

Data may lag behind the primary DB (eventual consistency for search).

## Common Gotchas

- **Too many shards** → degraded search performance, cluster instability
- **Too few shards** → can't scale horizontally
- **Not a primary database**: No ACID guarantees, possible data loss
- **Schema changes** are expensive (may require reindexing)
- **Memory hungry**: Requires significant heap for aggregations
