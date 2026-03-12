# Monitoring Methods & Alerting

Frameworks for deciding what to monitor and how to alert.

## RED Method (Request-Driven Services)

- **R**ate: Requests per second
- **E**rrors: Failed requests per second
- **D**uration: Latency distribution (p50, p95, p99)

Use for: APIs, web servers, microservices — anything that handles requests.

## USE Method (Infrastructure Resources)

- **U**tilization: % of resource capacity in use
- **S**aturation: Queue depth / backlog
- **E**rrors: Error events per second

Use for: CPU, memory, disk, network — hardware and infrastructure resources.

## Alerting Best Practices

- Alert on **symptoms** (high error rate), not causes (high CPU)
- Use **multi-window** burn rate alerting for SLOs
- Avoid alert fatigue — only alert on actionable conditions
