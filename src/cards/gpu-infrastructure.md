# GPU Infrastructure for ML/AI

Designing infrastructure to allocate, manage, and scale GPU resources for training and inference workloads.

## GPU vs CPU for ML

| Property | CPU | GPU |
|----------|-----|-----|
| **Cores** | 8-128 complex cores | 10,000+ simple cores |
| **Strength** | Sequential logic, branching | Massive parallelism, matrix math |
| **Memory** | System RAM (TBs possible) | HBM (80-192GB per GPU) |
| **Use case** | General compute, serving, I/O | Training, inference, batch processing |

## Key NVIDIA GPUs (2024-2025)

| GPU | HBM | Memory Bandwidth | FP16 TFLOPS | Use Case |
|-----|-----|-------------------|-------------|----------|
| **A100** | 80GB HBM2e | 2 TB/s | 312 | Training + inference (workhorse) |
| **H100** | 80GB HBM3 | 3.35 TB/s | 990 | Large-scale training (3x A100) |
| **H200** | 141GB HBM3e | 4.8 TB/s | 990 | Memory-intensive inference |
| **B200** | 192GB HBM3e | 8 TB/s | 2,250 | Next-gen training + inference |

**Memory bandwidth** is the key bottleneck for LLM inference (loading model weights each token generation step).

## Multi-GPU Communication

| Interconnect | Bandwidth | Use Case |
|-------------|-----------|----------|
| **NVLink** | 900 GB/s (H100) | GPU-to-GPU within a node |
| **NVSwitch** | Full bisection bandwidth | All-to-all within 8-GPU node |
| **InfiniBand** | 400 Gb/s | Node-to-node in cluster |
| **RoCE** (RDMA over Ethernet) | 100-400 Gb/s | Cost-effective alternative to InfiniBand |

## Model Parallelism

When a model doesn't fit on one GPU:

| Strategy | How It Works | When to Use |
|----------|-------------|-------------|
| **Data parallelism** | Same model on each GPU, different data batches, sync gradients | Model fits on one GPU, need more throughput |
| **Tensor parallelism** | Split individual layers across GPUs | Large model, need low latency (within a node) |
| **Pipeline parallelism** | Split model layers across GPUs sequentially | Very large models across nodes |
| **FSDP / ZeRO** | Shard model weights + optimizer state + gradients across GPUs | Memory-efficient data parallelism |

## GPU Cluster Architecture

```
Job Scheduler (Slurm/Kubernetes) → GPU Node Pool
    ↓                                    ↓
Job Queue (priority, preemption)    Node: 8× H100 + NVSwitch
                                         ↓
                                    Shared Storage (high-throughput parallel FS)
                                    (Lustre, GPFS, or cloud: S3 + local NVMe cache)
```

## Key Challenges

- **GPU utilization**: Training jobs often underutilize GPUs during data loading, checkpointing. Target >80% utilization.
- **Fault tolerance**: GPUs fail in large clusters. Checkpoint regularly, auto-restart from last checkpoint.
- **Scheduling**: Balance priority (production inference vs research training), preemption policies, bin-packing (fill nodes fully).
- **Memory management**: Model + KV cache + activations must fit in GPU memory. Quantization and offloading help.
- **Networking bottleneck**: Gradient synchronization in distributed training requires high-bandwidth, low-latency interconnect.

## Cloud GPU Options

| Provider | Offering | Key Feature |
|----------|----------|-------------|
| **AWS** | p5 (H100), p4d (A100) | Elastic, spot instances for training |
| **GCP** | A3 (H100), TPU v5 | TPUs for specific workloads |
| **Azure** | ND H100 v5 | InfiniBand-connected clusters |
| **CoreWeave** | Dedicated GPU cloud | Lower cost, GPU-specialized |

## Interview Tip

For Anthropic context: understand the difference between training infrastructure (massive GPU clusters, high interconnect bandwidth, checkpointing) and inference infrastructure (lower latency, autoscaling, memory bandwidth bottleneck). Know that model parallelism is required for large LLMs and that memory bandwidth — not compute — is the inference bottleneck.
