# Model Serving & Inference Optimization

Techniques for deploying and optimizing ML model inference in production.

## Serving Frameworks

| Framework | Key Feature | Use Case |
|-----------|-------------|----------|
| **vLLM** | PagedAttention, continuous batching | LLM serving (most popular open-source) |
| **TensorRT-LLM** | NVIDIA-optimized, quantization | Maximum throughput on NVIDIA GPUs |
| **Triton Inference Server** | Multi-model, multi-framework | General ML serving (not just LLMs) |
| **TGI** (Text Generation Inference) | HuggingFace, easy deployment | Quick LLM deployment |
| **SGLang** | RadixAttention, structured generation | LLM serving with constrained output |

## Key Optimization Techniques

### 1. Quantization

Reduce model weight precision to save memory and increase throughput.

| Precision | Bits per Weight | Memory vs FP16 | Quality Impact |
|-----------|----------------|-----------------|----------------|
| **FP16** | 16 | Baseline | None |
| **INT8** | 8 | 50% reduction | Minimal (<1% accuracy loss) |
| **INT4 (GPTQ/AWQ)** | 4 | 75% reduction | Small (1-3% accuracy loss) |
| **GGUF (llama.cpp)** | 2-8 mixed | Up to 85% reduction | Variable |

### 2. Speculative Decoding

Use a small "draft" model to generate candidate tokens, then verify in parallel with the large model.

- Draft model generates N tokens (fast, cheap)
- Large model verifies all N at once (single forward pass)
- Accept matching tokens, reject and regenerate from first mismatch
- **Result**: 2-3x speedup with identical output quality

### 3. KV Cache Optimization

| Technique | How It Works | Benefit |
|-----------|-------------|---------|
| **PagedAttention** | Manage KV cache like virtual memory pages | Eliminates memory fragmentation, ~4x more concurrent requests |
| **Multi-Query Attention (MQA)** | Share K/V heads across query heads | Smaller KV cache |
| **Grouped-Query Attention (GQA)** | Share K/V among groups of query heads | Balance between MHA and MQA |
| **Prefix caching** | Cache KV for shared prompt prefixes | Skip recomputation for common system prompts |

### 4. Batching (see also: LLM Inference API card)

Continuous batching is the standard — new requests join the batch at each iteration step.

## Serving Architecture

```
Client → Load Balancer → API Gateway (auth, rate limit, routing)
                              ↓
                     Request Router (model version, A/B test)
                              ↓
                    GPU Workers (model replicas)
                     ├── Model A v2 (primary)
                     └── Model A v1 (canary)
                              ↓
                     Response (streaming SSE)
```

## Model Deployment Patterns

| Pattern | How It Works | Use Case |
|---------|-------------|----------|
| **Blue-Green** | Two full environments, switch traffic | Zero-downtime model updates |
| **Canary** | Route small % of traffic to new model | Gradual rollout, catch regressions |
| **Shadow** | New model runs in parallel, results not served | Test new model with real traffic |
| **A/B Test** | Split traffic by user segment | Compare model quality metrics |

## Key Metrics to Monitor

- **Throughput**: Tokens/sec across all requests
- **Latency**: TTFT (time to first token), ITL (inter-token latency), E2E
- **GPU utilization**: Target >80% compute, monitor memory usage
- **Queue depth**: Requests waiting — triggers autoscaling
- **Error rate**: OOM errors, timeouts, malformed outputs

## Interview Tip

Know the difference between latency-optimized (small batch, fast response) and throughput-optimized (large batch, max GPU utilization) serving configurations. Mention speculative decoding as a "free lunch" optimization. For Anthropic, discuss how prefix caching saves compute for shared system prompts.
