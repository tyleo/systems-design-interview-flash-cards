# Design: Chat System (WhatsApp/Slack)

Designing a real-time messaging system supporting 1:1 and group chat with message persistence.

## Requirements

- **Functional**: 1:1 messaging, group chat (up to 500 members), online/offline status, read receipts, message history
- **Non-functional**: Low latency (<200ms delivery), message ordering, no message loss, high availability
- **Scale**: ~500M DAU, ~50B messages/day

## Real-Time Communication

| Protocol | When to Use |
|----------|------------|
| **WebSocket** | Primary — bidirectional, persistent connection for sending/receiving messages |
| **SSE** | Fallback for notification-only (one-way server→client) |
| **Long Polling** | Legacy fallback when WebSocket not available |

Clients maintain a **persistent WebSocket connection** to a chat server. The server pushes incoming messages in real time.

## Architecture

```
Client → Load Balancer → WebSocket Server ← → Message Service → Kafka → DB
                              ↓                      ↓
                    Connection Registry         Push Notification
                    (Redis: user→server)        (for offline users)
```

## Key Components

### Connection Registry
- Maps `user_id → websocket_server_id` in Redis
- When User A sends to User B: look up which server B is connected to, route message there
- If B is offline: queue message + send push notification

### Message Flow (1:1)
1. User A sends message via WebSocket
2. Chat server generates `message_id` (Snowflake — ordered, unique)
3. Message persisted to database (write-ahead)
4. Look up User B's connection server in Redis
5. Forward message to B's server → push to B via WebSocket
6. If B offline → store in offline queue + push notification

### Group Chat
- Small groups (<500): Fan-out on write — send message to each member's connection
- Large groups/channels: Fan-out on read — store once, members pull when online
- Group membership stored in DB, cached in Redis

## Storage

| Data | Store | Why |
|------|-------|-----|
| Messages | Cassandra / DynamoDB | Write-heavy, append-only, partition by `chat_id` |
| User profiles | PostgreSQL | Relational, low volume |
| Connection state | Redis | Fast lookups, ephemeral |
| Group membership | PostgreSQL + Redis cache | Relational + fast reads |
| Media/files | S3 + CDN | Large blobs, served via CDN |

## Message Ordering

- **Per-chat ordering**: Messages ordered by `message_id` (Snowflake timestamp-based)
- **Global ordering** not required — only within a conversation
- **Clock skew**: Server-assigned timestamps, not client timestamps

## Offline Handling

- Messages queued per user (Redis list or SQS)
- On reconnect: client sends last `message_id` → server sends all newer messages
- Push notifications via APNs/FCM for offline users

## Interview Tip

Focus on the WebSocket connection management and how you route messages between servers. The interviewer wants to see: connection registry, fan-out strategy for groups, offline message handling, and how you ensure no messages are lost.
