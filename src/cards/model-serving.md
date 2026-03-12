# Model Serving & Inference Optimization

Techniques for deploying and optimizing ML model inference in production.

## Serving Frameworks

| Framework | Key Feature | Use Case |
|-----------|-------------|----------|
| **vLLM** | PagedAttention, continuous batching | LLM serving (most popular OSS) |
| **TensorRT-LLM** | NVIDIA-optimized | Max throughput on NVIDIA GPUs |
| **Triton** | Multi-model, multi-framework | General ML serving |
| **SGLang** | RadixAttention, structured generation | Constrained output |

## Key Optimizations

| Technique | How It Works | Benefit |
|-----------|-------------|---------|
| **INT8 quantization** | Reduce weight precision from FP16 | 50% memory, <1% accuracy loss |
| **INT4 (GPTQ/AWQ)** | 4-bit weights | 75% memory, 1-3% accuracy loss |
| **Speculative decoding** | Small draft model generates candidates, large model verifies in parallel | 2-3x speedup, identical quality |
| **PagedAttention** | Manage KV cache like virtual memory pages | ~4x more concurrent requests |
| **Prefix caching** | Cache KV for shared prompt prefixes | Skip recomputation for system prompts |
| **Continuous batching** | New requests join batch at each iteration | Standard for LLM serving |

## Deployment Patterns

| Pattern | How It Works | Use Case |
|---------|-------------|----------|
| **Blue-Green** | Two full environments, switch traffic | Zero-downtime model updates |
| **Canary** | Route small % to new model | Gradual rollout |
| **Shadow** | New model runs in parallel, results not served | Test with real traffic |

## Key Metrics

- **Throughput**: Tokens/sec across all requests
- **Latency**: TTFT (time to first token), ITL (inter-token latency)
- **GPU utilization**: Target >80%, monitor memory
- **Queue depth**: Triggers autoscaling

## Interview Tip

Know latency-optimized (small batch) vs throughput-optimized (large batch) serving. Mention speculative decoding as a "free lunch." For Anthropic, discuss prefix caching for shared system prompts.
