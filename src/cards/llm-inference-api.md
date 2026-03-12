# LLM Inference API Design

Designing a system to serve large language model inference at scale (e.g., Claude, ChatGPT).

## Two Phases of Inference

1. **Prefill** (prompt processing): All input tokens processed in parallel. Compute-bound. Fast.
2. **Decode** (token generation): One token at a time, auto-regressively. Memory-bandwidth-bound. Slow.

Token generation speed depends more on **memory bandwidth** than compute — loading model weights from GPU memory is the bottleneck, not the math.

## Key Optimization: Batching

| Strategy | How It Works | Trade-off |
|----------|-------------|-----------|
| **Static/Naive** | Fixed batch, wait for all to finish | GPU idle while waiting for longest sequence |
| **Dynamic** | Group requests of similar length | Better utilization, still waits per batch |
| **Continuous** | Per-iteration scheduling, swap in new requests as others finish | Best utilization (~23x throughput improvement) |

Continuous batching (used by vLLM, TensorRT-LLM) is the standard for production serving.

## KV Cache

- Each token generation step reuses key/value tensors from all previous tokens
- **KV cache** stores these to avoid recomputation
- Grows linearly with sequence length — major memory consumer
- **PagedAttention** (vLLM): Manages KV cache like virtual memory pages, reducing waste

## Key Metrics

| Metric | What It Measures |
|--------|-----------------|
| Time to First Token (TTFT) | Latency until first output token (prefill speed) |
| Inter-Token Latency (ITL) | Time between consecutive output tokens |
| Tokens/second | Throughput (total tokens generated across all requests) |
| Requests/second | How many concurrent requests can be served |

## Scaling Architecture

```
Client → Load Balancer → API Gateway (auth, rate limit)
                              ↓
                      Request Queue (priority, fairness)
                              ↓
                    GPU Workers (continuous batching)
                              ↓
                      Response Streaming (SSE)
```

## Key Design Considerations

- **Streaming responses** via SSE (tokens sent as generated)
- **Rate limiting** per user/tier (token bucket)
- **Queuing** for traffic spikes (with priority levels)
- **Auto-scaling** GPU instances based on queue depth
- **Model sharding** across GPUs for large models (tensor parallelism)
- **Batch size vs latency trade-off**: Larger batches = higher throughput but higher per-request latency
