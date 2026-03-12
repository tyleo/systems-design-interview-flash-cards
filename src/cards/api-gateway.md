# AWS API Gateway

Managed service for creating, publishing, and managing APIs at any scale.

## Types

| Type | Protocol | Use Case |
|------|----------|----------|
| REST API | HTTP | Full-featured, usage plans, API keys, caching |
| HTTP API | HTTP | Simpler, cheaper, faster. Good for Lambda proxy. |
| WebSocket API | WebSocket | Real-time bidirectional (chat, live updates) |

## Key Features

- **Usage Plans + API Keys**: Per-client rate limiting and quotas
- **Caching**: Built-in response caching (0.5 GB – 237 GB)
- **Authorization**: IAM, Cognito, Lambda Authorizers
- **Request/Response Transformation**: Modify headers, body, status codes
- **WAF Integration**: Protect against common web exploits (REST API only)

## Common Pattern

Client → API Gateway → Lambda → DynamoDB

API Gateway handles auth, throttling, and routing. Lambda handles business logic. DynamoDB handles persistence.

## Gotcha

WebSocket APIs don't support usage plans. Use Lambda Authorizer for WebSocket rate limiting.
