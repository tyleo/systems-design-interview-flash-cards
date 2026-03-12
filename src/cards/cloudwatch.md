# AWS CloudWatch

AWS's native monitoring and observability service for logs, metrics, alarms, and dashboards.

## Core Components

| Component | Purpose |
|-----------|---------|
| **Metrics** | Numeric time-series data (CPU, request count, latency) |
| **Logs** | Centralized log collection and querying |
| **Alarms** | Trigger actions based on metric thresholds |
| **Dashboards** | Visualization of metrics and logs |
| **Events / EventBridge** | React to state changes in AWS resources |

## Metrics

- **Basic monitoring**: Free, 5-minute intervals (EC2, RDS, etc.)
- **Detailed monitoring**: Paid, 1-minute intervals
- **Custom metrics**: Push your own (e.g., business KPIs, queue depth)
- **High-resolution metrics**: Down to 1-second intervals (paid)
- Retention: 1-second data → 3 hours, 1-minute → 15 days, 5-minute → 63 days, 1-hour → 15 months

## Logs

- **Log Groups**: Container for log streams (one per application/service)
- **Log Streams**: Sequence of events from a single source
- **Insights**: SQL-like query language for log analysis
- **Metric Filters**: Extract metrics from log patterns (e.g., count ERROR occurrences)

## Alarms

- **States**: OK, ALARM, INSUFFICIENT_DATA
- **Actions**: SNS notification, Auto Scaling, Lambda, EC2 action
- **Composite Alarms**: Combine multiple alarms with AND/OR logic
- **Anomaly Detection**: ML-based dynamic thresholds

## Key Limits & Pricing

| Resource | Free Tier | Cost After |
|----------|-----------|------------|
| Metrics | 10 custom metrics | $0.30/metric/month (first 10K) |
| Alarms | 10 standard alarms | $0.10/alarm/month |
| Log ingestion | 5 GB/month | $0.50/GB |
| Log storage | 5 GB/month | $0.03/GB/month |
| Dashboards | 3 dashboards (50 metrics) | $3/dashboard/month |

## Common Pattern

CloudWatch Alarm → SNS Topic → Lambda (auto-remediation) or PagerDuty/Slack (human alert)
