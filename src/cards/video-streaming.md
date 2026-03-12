# Video Streaming (YouTube-like)

Designing a system that ingests, processes, stores, and streams video to millions of users.

## Architecture Overview

```
Upload → Transcoding → Storage (S3) → CDN → Playback (HLS/DASH)
```

## Upload Pipeline

1. Client uploads raw video to **object storage** (S3) via pre-signed URL
2. Upload triggers **transcoding job** (via SQS/SNS/event)
3. Metadata (title, description, user) stored in database

## Transcoding

Converts raw video into multiple formats and resolutions for adaptive streaming.

| Codec | Bandwidth Savings vs H.264 | Encoding Cost |
|-------|---------------------------|---------------|
| H.264 | Baseline | Low |
| VP9 | 30-40% savings | Medium |
| AV1 | 50-60% savings | 50-100x more expensive |

- Stateless **FFmpeg workers** process jobs in parallel
- Each video encoded at multiple quality levels: 240p, 360p, 720p, 1080p, 4K
- Each quality level chopped into **2-10 second segments**
- Worker pools auto-scale based on queue depth

## Adaptive Bitrate Streaming (ABR)

The player dynamically switches quality based on network conditions.

| Protocol | Segment Size | Used By |
|----------|-------------|---------|
| **HLS** (HTTP Live Streaming) | 6-10 sec | Apple devices, Safari |
| **DASH** (Dynamic Adaptive Streaming over HTTP) | 1-5 sec | Chrome, Firefox, Edge, YouTube |

Both use a **manifest file** listing available qualities and segment URLs.

## Content Delivery

- Videos served via **CDN edge servers** (CloudFront, Akamai)
- Cache hit → serve directly (~5-50ms)
- Cache miss → fetch from regional cache or origin (S3)
- Popular videos are "hot" and stay cached; long-tail videos evicted

## Key Design Decisions

- **Storage**: S3 for video segments, PostgreSQL/DynamoDB for metadata
- **Thumbnails**: Generated during transcoding, served via CDN
- **View counting**: Async — write to Kafka, aggregate with stream processor
- **Recommendations**: Separate ML service, precomputed and cached
- **Search**: Elasticsearch index on video metadata
