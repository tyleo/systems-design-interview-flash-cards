# AWS CloudFront

AWS's CDN service. Caches and delivers content from 400+ edge locations globally.

## Architecture

```
Client → Edge Location (cache hit?) → Regional Edge Cache → Origin (S3, ALB, custom)
```

Two cache layers: **Edge Locations** (closest to users) and **Regional Edge Caches** (13 regions, larger cache).

## Key Features

| Feature | Description |
|---------|-------------|
| **Cache Behaviors** | Rules matching URL patterns to different origins and settings |
| **Origin Types** | S3, ALB/ELB, EC2, API Gateway, any HTTP server |
| **SSL/TLS** | Free SSL via ACM, custom certificates supported |
| **Signed URLs/Cookies** | Restrict access to authorized users |
| **Geo-restriction** | Block/allow content by country |
| **Compression** | Automatic gzip/Brotli for text-based content |

## Edge Compute

| | CloudFront Functions | Lambda@Edge |
|--|---------------------|-------------|
| Runtime | JavaScript | Node.js, Python |
| Execution | Edge location | Regional Edge Cache |
| Max duration | < 1 ms | 5 sec (viewer) / 30 sec (origin) |
| Memory | 2 MB | 128-3,008 MB |
| Network/file access | No | Yes |
| Cost | ~1/6th of Lambda@Edge | Higher |
| Use case | URL rewrites, header manipulation, simple auth | Complex auth, A/B testing, origin selection |

## Four Interception Points

1. **Viewer Request**: When user sends request (auth, redirects)
2. **Origin Request**: Before forwarding to origin (routing, caching logic)
3. **Origin Response**: After origin responds (add headers, transform)
4. **Viewer Response**: Before returning to user (security headers, CORS)

## Key Limits

| Property | Limit |
|----------|-------|
| Max file size | 30 GB (via single download) |
| Distributions per account | 200 |
| Cache behaviors per distribution | 25 (can increase) |
| Origins per distribution | 25 (can increase) |
| Lambda@Edge concurrency | 1,000/region default (increase via support) |

## Common Patterns

- **S3 + CloudFront**: Static website / asset hosting
- **ALB + CloudFront**: Dynamic API with edge caching
- **CloudFront + WAF**: DDoS and bot protection at the edge
- **Signed URLs**: Time-limited access to premium content (video, downloads)
