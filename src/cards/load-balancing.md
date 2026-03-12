# Load Balancing

Distributes incoming traffic across multiple servers to improve availability and throughput.

## Layer 4 vs Layer 7

| | Layer 4 (Transport) | Layer 7 (Application) |
|--|---------------------|----------------------|
| Routes by | IP + port | HTTP headers, URL path, cookies |
| Speed | Faster (less inspection) | Slower (deep packet inspection) |
| Use case | TCP/UDP traffic, extreme perf | HTTP routing, A/B testing, auth |
| Example | AWS NLB | AWS ALB, NGINX |

## Common Algorithms

- **Round Robin**: Requests distributed sequentially across servers
- **Weighted Round Robin**: Servers with more capacity get more requests
- **Least Connections**: Routes to server with fewest active connections
- **IP Hash**: Same client IP always goes to same server (session affinity)
- **Consistent Hashing**: Minimizes redistribution when servers change

## AWS Load Balancers

| | ALB | NLB |
|--|-----|-----|
| Layer | 7 (HTTP/HTTPS) | 4 (TCP/UDP) |
| Performance | Content-based routing | Millions of req/sec, ultra-low latency |
| Static IP | No (use Global Accelerator) | Yes |
| WebSockets | Yes | Yes |
| WAF Support | Yes | No |
| Idle Timeout | 60s (adjustable) | 350s (fixed) |

## Key Interview Point

WebSockets require sticky sessions or Layer 4 balancing due to persistent connections.
