# AWS SQS & SNS

Managed messaging services. SQS = queue (point-to-point). SNS = pub/sub (fan-out).

## SQS (Simple Queue Service)

### Standard vs FIFO

| Property | Standard | FIFO |
|----------|----------|------|
| Throughput | **Unlimited** TPS | **3,000 msg/sec** (batching) or **300/sec** (no batch); high-throughput mode: **70,000/sec** |
| Ordering | Best-effort | **Strict** (per message group) |
| Delivery | At-least-once (possible duplicates) | **Exactly-once** |
| Use case | High throughput, order not critical | Order matters, no duplicates |

### Key Limits

| Property | Value |
|----------|-------|
| Max message size | **256 KB** (use SQS Extended Client + S3 for larger) |
| Visibility timeout | **30 sec** default (0 sec – 12 hours) |
| Message retention | **4 days** default (60 sec – 14 days) |
| Long polling wait | Up to **20 seconds** |
| Delay queue | Up to **15 minutes** |

### Key Concepts

- **Visibility Timeout**: After a consumer reads a message, it's hidden from others for this duration. If not deleted, it reappears.
- **Dead Letter Queue (DLQ)**: Messages that fail processing N times are moved here for investigation.
- **Long Polling**: Reduces empty responses and cost by waiting for messages.

## SNS (Simple Notification Service)

- **Pub/Sub model**: Publishers send to a topic, all subscribers receive
- **Fan-out pattern**: SNS → multiple SQS queues (each gets a copy)
- **Push-based**: SNS pushes to subscribers (HTTP, Lambda, SQS, email, SMS)
- **Max message size**: 256 KB
- **SNS FIFO**: 3,000 msg/sec per topic; 300 msg/sec per message group

### SNS Batching (PublishBatch API)

- Send up to **10 messages per API call** (reduces cost up to 10x)
- Total batch payload: **256 KB** max across all messages
- Each message needs a unique batch ID
- Check response for **partial failures** (some messages in batch can fail while others succeed)
- Batching rate: 3,000 batch requests/sec = up to **30,000 messages/sec**

### SNS Message Filtering

- Subscribers can set **filter policies** to receive only matching messages
- Filter on **message attributes** or **message body** content
- Up to **200 filter policies per topic**, 10,000 per account
- Filter changes take up to **15 minutes** to propagate

## Common Pattern: SNS + SQS Fan-out

Producer → SNS Topic → multiple SQS queues → independent consumers. Decouples producers from consumers and enables parallel processing.
