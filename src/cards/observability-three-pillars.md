# Observability (Three Pillars)

Understanding system behavior from its external outputs. Critical for operating distributed systems.

## 1. Logs

- **What**: Timestamped text records of discrete events
- **Use**: Debugging specific errors, audit trails
- **Format**: Structured (JSON) preferred over unstructured (plain text)
- **Challenge**: High volume, expensive to store and query at scale
- **Tools**: CloudWatch Logs, ELK Stack, Loki, Datadog

## 2. Metrics

- **What**: Numeric measurements aggregated over time (counters, gauges, histograms)
- **Use**: Dashboards, alerting, trend analysis
- **Examples**: Request rate, error rate, latency percentiles (p50/p95/p99), CPU usage
- **Challenge**: High cardinality (many unique label combinations) is expensive
- **Tools**: CloudWatch Metrics, Prometheus + Grafana, Datadog

## 3. Traces

- **What**: End-to-end path of a request through multiple services
- **Use**: Finding latency bottlenecks, understanding service dependencies
- **Key concepts**: Trace ID, Span (one unit of work), Parent-child span relationships
- **Challenge**: Sampling needed at high traffic (can't trace every request)
- **Tools**: AWS X-Ray, Jaeger, Zipkin, Tempo

## OpenTelemetry (OTel)

Open-source standard for collecting all three signals. Includes:
- **SDKs**: Instrument your code (auto or manual)
- **Collector**: Receives, processes, exports telemetry data
- **OTLP**: Standard protocol for transmitting telemetry

Key benefit: **Correlation** — TraceId links logs, metrics, and spans for the same request.
