# AWS OpenSearch (formerly Elasticsearch Service)

Managed search and analytics service. Open-source fork of Elasticsearch, fully AWS-integrated.

## OpenSearch vs Elasticsearch

- API-compatible with Elasticsearch 7.x (most tools/clients work with both)
- AWS OpenSearch adds: serverless option, fine-grained access control, alerting, anomaly detection

## Key Limits

| Property | Value |
|----------|-------|
| Max shards per data node | **1,000** (default, up to **4,000** on newer versions) |
| Recommended shard size | **20-40 GB** |
| Max domain storage | **3 PB** (with scaling) |
| Heap memory | 50% of instance RAM, max **32 GB** |
| Instance types | Up to ~768 GB RAM |

## Deployment Options

| Mode | Description |
|------|-------------|
| **Provisioned** | You choose instance types, count, storage |
| **Serverless** | Auto-scales compute and storage. No cluster management. |
| **Ingestion Pipelines** | Managed data pipeline into OpenSearch |

## Common Use Cases

| Use Case | Why OpenSearch |
|----------|---------------|
| Full-text search | Inverted index, relevance scoring, fuzzy matching |
| Log analytics | ELK/OpenSearch Dashboards for log exploration |
| Security analytics (SIEM) | Real-time threat detection, anomaly detection |
| Application monitoring | Metrics + logs + traces in one place |
| E-commerce product search | Faceted search, autocomplete, synonyms |

## Architecture Pattern

```
App DB (PostgreSQL) → Change Data Capture → OpenSearch
                                                ↓
                                    Search API queries served here
```

Search index is a **secondary data store** — source of truth remains the primary DB.

## OpenSearch Dashboards

- Visualization and exploration tool bundled with OpenSearch
- Supports: Line charts, bar charts, pie charts, heatmaps, maps, tables
- Query with: OpenSearch DSL (JSON), SQL, PPL (Piped Processing Language)

## Key Gotchas

- **Not a primary database**: No ACID, possible data loss
- **Reindexing for schema changes**: Changing field mappings is expensive
- **Memory-intensive**: Aggregations need heap; monitor JVM pressure
- **Shard management**: Too many small shards → overhead; too few → can't scale
