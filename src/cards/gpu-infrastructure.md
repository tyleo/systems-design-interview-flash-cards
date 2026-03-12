# GPU Infrastructure for ML/AI

Designing infrastructure to allocate, manage, and scale GPU resources for training and inference.

## GPU vs CPU for ML

| Property | CPU | GPU |
|----------|-----|-----|
| **Cores** | 8-128 complex | 10,000+ simple |
| **Strength** | Sequential logic | Massive parallelism, matrix math |
| **Memory** | System RAM (TBs) | HBM (80-192GB per GPU) |

## Key NVIDIA GPUs

| GPU | HBM | Bandwidth | FP16 TFLOPS |
|-----|-----|-----------|-------------|
| **A100** | 80GB HBM2e | 2 TB/s | 312 |
| **H100** | 80GB HBM3 | 3.35 TB/s | 990 |
| **H200** | 141GB HBM3e | 4.8 TB/s | 990 |
| **B200** | 192GB HBM3e | 8 TB/s | 2,250 |

**Memory bandwidth** is the key bottleneck for LLM inference.

## Multi-GPU Communication

| Interconnect | Bandwidth | Use Case |
|-------------|-----------|----------|
| **NVLink** | 900 GB/s (H100) | GPU-to-GPU within a node |
| **NVSwitch** | Full bisection | All-to-all within 8-GPU node |
| **InfiniBand** | 400 Gb/s | Node-to-node in cluster |

## Key Challenges

- **GPU utilization**: Target >80%. Jobs underutilize during data loading, checkpointing.
- **Fault tolerance**: GPUs fail at scale. Checkpoint regularly, auto-restart.
- **Scheduling**: Balance priority (production inference vs research training), bin-packing.
- **Memory**: Model + KV cache + activations must fit. Quantization and offloading help.
- **Networking**: Gradient sync requires high-bandwidth, low-latency interconnect.

## Interview Tip

For Anthropic: understand training infra (massive clusters, high interconnect, checkpointing) vs inference infra (low latency, autoscaling). Memory bandwidth — not compute — is the inference bottleneck.
