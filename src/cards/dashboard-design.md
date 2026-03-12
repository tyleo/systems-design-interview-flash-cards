# Monitoring & Dashboard Design

Designing dashboards to visualize operational metrics in real-time.

## Architecture

```
Applications → Metrics Collection → Time-Series DB → Visualization → Alerting
```

## Visualization: Grafana

- Open-source dashboarding tool
- Connects to Prometheus, InfluxDB, Elasticsearch, CloudWatch, and many more
- Supports time-series graphs, heatmaps, gauges, tables, alerts
- Variables and templating for reusable dashboards

## Dashboard Design Principles

- **Separate layers**: Infrastructure metrics, application metrics, business metrics
- **Use the RED method**: Rate, Errors, Duration for request-driven services
- **Use the USE method**: Utilization, Saturation, Errors for infrastructure
- **Top-level overview** → drill-down into specific services
- **Annotations**: Mark deployments, incidents, config changes on graphs

## Scaling Considerations

- **Recording rules** (Prometheus): Pre-compute expensive queries
- **Downsampling**: Reduce resolution for older data
- **Federation/Sharding**: Split metrics across multiple Prometheus instances
- **Long-term storage**: Thanos, Cortex, or Mimir for durable Prometheus storage

## Key Components

1. **Metrics agents** on each service (Prometheus exporter, StatsD, OTel SDK)
2. **Time-series DB** for storage + query
3. **Alerting rules** with escalation policies
4. **Dashboard UI** (Grafana) with role-based access
5. **Anomaly detection** (optional) for auto-threshold alerting
