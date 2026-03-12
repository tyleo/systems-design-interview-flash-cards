# Design: Chat System (WhatsApp/Slack)

Designing a real-time messaging system supporting 1:1 and group chat with message persistence.

## Requirements

- **Functional**: 1:1 messaging, group chat (up to 500), online/offline status, read receipts, history
- **Non-functional**: <200ms delivery, message ordering, no message loss, high availability
- **Scale**: ~500M DAU, ~50B messages/day

## Real-Time Communication

Clients maintain a **persistent WebSocket connection** to a chat server. Server pushes incoming messages in real time. SSE or long polling as fallbacks.

## Key Components

**Connection Registry**: Maps `user_id → websocket_server_id` in Redis. Route messages to the right server.

**Message Flow (1:1)**: Send via WebSocket → generate Snowflake ID → persist to DB → look up recipient's server in Redis → forward → push via WebSocket. If offline → queue + push notification.

**Group Chat**: Small groups (<500): fan-out on write (send to each member). Large channels: fan-out on read (store once, members pull).

## Storage

| Data | Store | Why |
|------|-------|-----|
| Messages | Cassandra / DynamoDB | Write-heavy, append-only, partition by chat_id |
| User profiles | PostgreSQL | Relational, low volume |
| Connection state | Redis | Fast lookups, ephemeral |
| Media/files | S3 + CDN | Large blobs |

## Message Ordering

- Per-chat ordering via `message_id` (Snowflake timestamp-based)
- Global ordering not required — only within a conversation
- Server-assigned timestamps, not client timestamps

## Offline Handling

- Messages queued per user (Redis list or SQS)
- On reconnect: client sends last `message_id` → server sends all newer
- Push notifications via APNs/FCM for offline users

## Interview Tip

Focus on WebSocket connection management and message routing between servers. Key points: connection registry, fan-out strategy for groups, offline message handling, and ensuring no messages are lost.
