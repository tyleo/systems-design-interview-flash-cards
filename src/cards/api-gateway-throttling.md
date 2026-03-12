# API Gateway Throttling

How AWS API Gateway rate-limits requests to protect backend services.

## Default Limits

| Property | Default |
|----------|---------|
| Steady-state rate | **10,000 requests/sec** per region per account |
| Burst capacity | **5,000 requests** |
| Max payload size | **10 MB** |
| Max timeout | **29 seconds** (REST) / **30 seconds** (HTTP) |

## How Throttling Works

- Uses **token bucket algorithm** for throttling
- Exceeding limits returns **429 Too Many Requests**
- Limits are per-account, per-region (shared across all APIs)
- Can set per-API, per-stage, and per-client (via usage plans) throttling
