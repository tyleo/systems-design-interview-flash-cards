# Design: Social Media Feed (Twitter/Instagram)

Designing a system that generates and serves personalized content feeds to hundreds of millions of users.

## Requirements

- **Functional**: Post content, follow users, view personalized feed (reverse chronological + ranked), like/comment
- **Non-functional**: Feed generation <500ms, high availability, eventual consistency acceptable
- **Scale**: ~500M DAU, ~1K avg followers per user, some celebrities with 50M+ followers

## The Core Problem: Fan-Out

How do you get a user's feed? Two approaches:

| Strategy | How It Works | Pros | Cons |
|----------|-------------|------|------|
| **Fan-out on Write** (push) | When user posts, write to every follower's feed cache | Fast reads, precomputed feed | Expensive for celebrities (50M writes per post), wasted work for inactive users |
| **Fan-out on Read** (pull) | When user opens feed, query all followed users' posts at read time | No write amplification | Slow reads, N queries to build feed |
| **Hybrid** (Twitter's approach) | Push for normal users, pull for celebrities | Best of both worlds | More complex |

## Hybrid Architecture

```
Post → Write to Posts DB
         ↓
   Fan-out Service → For normal users (<10K followers): write to follower feed caches
                   → For celebrities (>10K followers): skip fan-out

Feed Request → Merge precomputed feed cache + pull celebrity posts → Rank → Return
```

## Storage

| Data | Store | Why |
|------|-------|-----|
| Posts | PostgreSQL / DynamoDB | Structured, indexed by user_id + timestamp |
| Feed cache | Redis (sorted sets) | Fast reads, score = timestamp, trim to last 1000 posts |
| Social graph | PostgreSQL + Redis cache | Follow relationships, adjacency list |
| Media | S3 + CDN | Images/videos served from edge |
| User profiles | PostgreSQL + Redis cache | Low-volume, read-heavy |

## Feed Generation Pipeline

1. **Fetch**: Get precomputed feed from Redis (fan-out on write results)
2. **Merge**: Pull recent posts from celebrities the user follows
3. **Rank**: ML ranking model scores posts by relevance (engagement signals, recency, relationship strength)
4. **Filter**: Remove blocked users, seen posts, policy violations
5. **Paginate**: Return top N posts with cursor for next page

## Ranking Signals

- **Engagement**: Likes, comments, shares on the post
- **Recency**: Time since posted (decay function)
- **Relationship**: How often user interacts with the author
- **Content type**: User's preference for photos vs text vs video
- **Diversity**: Avoid showing 10 posts from same author

## Scaling Considerations

- **Feed cache eviction**: Keep only last 1000 posts per user in Redis; older → query DB
- **Sharding**: Shard feed cache by `user_id`, posts by `post_id`
- **Celebrity post propagation**: Eventual consistency OK — small delay for fan-out
- **Pagination**: Cursor-based (not offset) — use last seen `post_id` as cursor

## Interview Tip

The key insight is the hybrid fan-out model. Always mention the celebrity problem (high fan-out users) unprompted — it shows you understand scale. Discuss the trade-off between precomputation (fast reads) and freshness (real-time).
