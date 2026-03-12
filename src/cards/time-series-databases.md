# Time-Series Databases

Databases optimized for storing and querying timestamped data points (metrics, IoT, financial data).

## What Makes Them Different

- **Append-mostly**: Data is almost always inserted, rarely updated
- **Time-indexed**: Queries are almost always filtered by time range
- **Downsampling**: Older data can be aggregated to save space
- **Automatic expiry**: Built-in retention policies (e.g., delete after 90 days)
- **Compression**: Specialized for numeric time-series (delta encoding, gorilla compression)

## Key Players

| Database | Collection Model | Query Language | Best For |
|----------|-----------------|---------------|----------|
| **Prometheus** | Pull (scrapes endpoints) | PromQL | Cloud-native monitoring, Kubernetes |
| **InfluxDB** | Push (agents send data) | InfluxQL / Flux | IoT, application metrics, long retention |
| **TimescaleDB** | Push (SQL inserts) | SQL (PostgreSQL) | Teams wanting SQL, hybrid workloads |
| **CloudWatch** | Push (AWS SDK) | CloudWatch Insights | AWS-native monitoring |
| **Datadog** | Agent-based | Datadog query language | SaaS monitoring (all-in-one) |

## Prometheus Architecture

```
App (exposes /metrics) ←── Prometheus (scrapes every 15-60s) → Alertmanager → PagerDuty/Slack
                                    ↓
                              Local TSDB
                                    ↓
                               Grafana (visualization)
```

- **Labels**: Key-value pairs for dimensional data (e.g., `http_requests{method="GET", status="200"}`)
- **Recording rules**: Pre-compute expensive queries
- **No built-in clustering**: Use Thanos/Cortex/Mimir for HA and long-term storage

## Data Model

```
metric_name{label1="value1", label2="value2"} <value> <timestamp>

Example:
http_request_duration_seconds{method="GET", path="/api"} 0.045 1710000000
```

## When to Use Time-Series DB vs Regular DB

| Scenario | Choice |
|----------|--------|
| Infrastructure monitoring | Prometheus / Datadog |
| IoT sensor data | InfluxDB / TimescaleDB |
| Application metrics + dashboards | Prometheus + Grafana |
| Need SQL queries on time data | TimescaleDB |
| AWS-only monitoring | CloudWatch |
| Already have PostgreSQL | TimescaleDB extension |
