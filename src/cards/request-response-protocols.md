# Request-Response Protocols

Protocols where the client initiates a request and waits for a response.

## HTTP / REST

- Default for most APIs. Simple, well-understood, cacheable.
- Stateless — each request is independent.
- Use for: External APIs, CRUD operations, browser clients.

## gRPC

- Uses Protocol Buffers (binary serialization) — smaller and faster than JSON
- Supports streaming (client, server, and bidirectional)
- Strong typing via `.proto` schema files
- **Gotcha**: No native browser support (needs grpc-web proxy)
- Use for: Internal microservice communication, low-latency RPCs

## Comparison

| Protocol | Direction | Connection | Best For |
|----------|-----------|------------|----------|
| HTTP (REST) | Request-response | Short-lived | CRUD APIs (90% of cases) |
| gRPC | Bidirectional | Persistent (HTTP/2) | Internal service-to-service |
