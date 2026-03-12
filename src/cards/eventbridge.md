# AWS EventBridge

Serverless event bus for routing events between AWS services, SaaS apps, and your applications.

## Core Concepts

- **Event Bus**: Channel that receives events (default bus gets AWS service events)
- **Rule**: Pattern that matches incoming events and routes to targets
- **Target**: What gets invoked (Lambda, SQS, SNS, Step Functions, etc.)
- **Event Pattern**: JSON-based filter on event structure and content

## Key Limits

| Property | Default |
|----------|---------|
| Targets per rule | **5** |
| PutEvents throughput | **10,000 req/sec** (top regions, adjustable) |
| Event payload size | **256 KB** |
| Retry policy | Up to **24 hours** |

## Key Features

- **Schema Registry**: Auto-discover event schemas
- **Archive & Replay**: Save events and replay later (great for debugging)
- **Cross-account**: Send events between AWS accounts
- **API Destinations**: Route to external HTTP APIs with auth
- **Scheduler**: Cron and one-time scheduled events

## EventBridge vs SNS vs SQS

| Property | EventBridge | SNS | SQS |
|----------|-------------|-----|-----|
| Pattern | Content-based routing | Topic-based pub/sub | Point-to-point queue |
| Filtering | Rich content-based | Attribute-based | None |
| Throughput | ~10K/sec (adjustable) | Very high | Unlimited (standard) |
| Use case | Event-driven orchestration | Fan-out notifications | Work queue / buffering |

## When to Use

- Content-based event routing (different targets based on payload)
- AWS service event integration (EC2 state changes, S3 events)
- Decoupling producers from consumers with rich filtering
- Scheduled tasks (replacing CloudWatch Events / cron)
