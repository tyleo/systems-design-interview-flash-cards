# Event-Driven Architecture

Components communicate by producing and consuming **events** rather than direct calls.

## Core Concepts

- **Event**: A record that something happened (e.g., "OrderPlaced", "UserSignedUp")
- **Producer**: Emits events (doesn't know who consumes them)
- **Consumer**: Reacts to events
- **Event Bus/Broker**: Transports events (Kafka, SQS, SNS, EventBridge)

## Patterns

### Pub/Sub (Fan-out)
Producer → Topic → Multiple consumers each get a copy.
Example: OrderPlaced → notification service, analytics, inventory.

### Event Queue (Point-to-Point)
Producer → Queue → Single consumer processes each message.
Example: Video uploaded → transcoding worker.

## Benefits

- **Loose coupling**: Producers don't know about consumers
- **Scalability**: Add consumers independently
- **Resilience**: Services can process at their own pace
- **Auditability**: Event log captures full history

## Challenges

- **Eventual consistency**: Read model may lag behind writes
- **Complexity**: Harder to trace, debug, and test than direct calls
- **Ordering**: Must handle out-of-order events
- **Idempotency**: Consumers must handle duplicate events

## AWS Services for Event-Driven Architecture

| Service | Pattern |
|---------|---------|
| **EventBridge** | Central event bus, routing rules, cross-account |
| **SNS** | Pub/sub fan-out |
| **SQS** | Message queue (point-to-point) |
| **Kinesis** | Real-time streaming |
| **DynamoDB Streams** | Change data capture from DynamoDB |
| **Lambda** | Event consumer (triggered by any of the above) |
