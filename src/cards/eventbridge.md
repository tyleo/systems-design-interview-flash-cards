# AWS EventBridge

Serverless event bus for routing events between AWS services, SaaS apps, and your own applications.

## Core Concepts

- **Event Bus**: Channel that receives events. Default bus gets AWS service events; custom buses for your apps.
- **Rule**: Pattern that matches incoming events and routes them to targets.
- **Target**: What gets invoked when a rule matches (Lambda, SQS, SNS, Step Functions, etc.).
- **Event Pattern**: JSON-based filter that matches event structure and content.

## Key Limits

| Property | Default |
|----------|---------|
| Rules per event bus | **300** (most regions) |
| Targets per rule | **5** (hard limit) |
| PutEvents throughput | **10,000 req/sec** (us-east-1, us-west-2, eu-west-1) |
| PutEvents throughput | **400-2,400 req/sec** (other regions) |
| Target invocations | **18,750/sec** (top regions), lower elsewhere |
| Event payload size | **256 KB** |
| Event buses per account | 100 |
| Retry policy | Up to **24 hours**, with configurable max retries |

All throughput limits are adjustable via AWS support.

## Key Features

| Feature | Description |
|---------|-------------|
| **Event Patterns** | Filter by source, detail-type, and any field in the event body |
| **Schema Registry** | Auto-discover and store event schemas |
| **Archive & Replay** | Save events and replay them later (great for debugging) |
| **Cross-account** | Send events between AWS accounts |
| **API Destinations** | Route events to external HTTP APIs with auth |
| **Pipes** | Point-to-point integrations with filtering, enrichment, transformation |
| **Scheduler** | Cron and one-time scheduled events |

## EventBridge vs SNS vs SQS

| Property | EventBridge | SNS | SQS |
|----------|-------------|-----|-----|
| Pattern | Event routing (content-based) | Pub/sub (topic-based) | Queue (point-to-point) |
| Filtering | Rich content-based filtering | Attribute-based filtering | No filtering |
| Targets | 20+ AWS services directly | SQS, Lambda, HTTP, email, SMS | Single consumer |
| Throughput | ~10K events/sec (adjustable) | Very high | Unlimited (standard) |
| Use case | Event-driven orchestration | Fan-out notifications | Work queue / buffering |

## Common Patterns

**Decoupled microservices:**
```
Service A → EventBridge → Rule 1 → Lambda (process)
                        → Rule 2 → SQS (queue for batch)
                        → Rule 3 → SNS (notify)
```

**Scheduled jobs:**
EventBridge Scheduler → Lambda (runs every 5 min, daily report, etc.)

**Cross-service integration:**
S3 upload event → EventBridge → Step Functions workflow → multiple processing steps

## When to Use EventBridge

- Content-based event routing (different targets based on event payload)
- AWS service event integration (react to EC2 state changes, S3 events, etc.)
- Decoupling producers from consumers with rich filtering
- Scheduled tasks (replacing CloudWatch Events / cron)
