# Distributed Training

Techniques for training large ML models across multiple GPUs and nodes.

## Why Distributed Training?

- Large models (100B+ parameters) don't fit on a single GPU (80GB H100)
- Even smaller models benefit from parallel training for speed
- GPT-4 class models require thousands of GPUs training for months

## Parallelism Strategies

### Data Parallelism

Each GPU holds a **full copy** of the model but processes different data.

```
GPU 0: Model copy → Batch 0 → Gradients → AllReduce → Update
GPU 1: Model copy → Batch 1 → Gradients → AllReduce → Update
GPU 2: Model copy → Batch 2 → Gradients → AllReduce → Update
```

- **Sync**: AllReduce aggregates gradients across GPUs (average)
- **Limitation**: Each GPU must hold the full model — fails for very large models
- **Frameworks**: PyTorch DDP (DistributedDataParallel)

### Fully Sharded Data Parallelism (FSDP / ZeRO)

Shards model weights, gradients, and optimizer state across GPUs. Each GPU holds only a **fraction** of the model.

| ZeRO Stage | What's Sharded | Memory Savings |
|------------|---------------|----------------|
| **Stage 1** | Optimizer state | ~4x |
| **Stage 2** | + Gradients | ~8x |
| **Stage 3** | + Model weights | ~Nx (N = GPU count) |

Weights are gathered on-demand (all-gather before forward/backward, release after). Trades communication for memory.

### Tensor Parallelism

Split individual **layers** across GPUs. Each GPU computes part of a matrix multiplication.

- Best within a single node (requires high-bandwidth NVLink)
- Typical: split across 2-8 GPUs
- Low latency but high communication overhead

### Pipeline Parallelism

Split model **layers** sequentially across GPUs. Each GPU handles a stage.

```
GPU 0: Layers 0-15   → activations →
GPU 1: Layers 16-31  → activations →
GPU 2: Layers 32-47  → activations →
GPU 3: Layers 48-63  → output
```

- **Bubble problem**: GPUs idle while waiting for upstream activations
- **Micro-batching**: Split batch into micro-batches to keep GPUs busy (reduces bubble)
- Best for cross-node parallelism (lower bandwidth OK)

## 3D Parallelism (Common in Practice)

Combine all three for large-scale training:

```
Tensor Parallel (within node, 8 GPUs)
  × Pipeline Parallel (across nodes, 4 stages)
    × Data Parallel (across groups, N replicas)
```

Example: 256 GPUs = 8 TP × 4 PP × 8 DP

## Key Training Infrastructure

### Checkpointing
- Save model state periodically (every N steps)
- Large models: checkpoint can be 1-2TB
- Async checkpointing: save to network storage without blocking training
- Critical for fault recovery in multi-day training runs

### Mixed Precision Training
- Forward pass: FP16/BF16 (fast, less memory)
- Loss scaling: Prevent gradient underflow in FP16
- Master weights: Maintain FP32 copy for optimizer updates
- **BF16 preferred** over FP16: Same range as FP32, no loss scaling needed

### Data Loading
- Training data bottleneck: GPUs starve if data loading is slow
- Solutions: Prefetching, parallel data loaders, data stored on fast NVMe/parallel FS
- **WebDataset / Mosaic StreamingDataset**: Stream training data from cloud storage

## Failure Handling

- GPU failures are common at scale (mean time between failures decreases with cluster size)
- **Elastic training**: Continue training with fewer GPUs when one fails
- **Redundant workers**: Hot spare GPUs that take over
- **Checkpoint + restart**: Most common — roll back to last checkpoint, restart

## Key Numbers

- **Communication overhead**: AllReduce for 175B params ≈ 350GB per step per GPU
- **Training cost**: GPT-4 class ≈ $50-100M in compute
- **Training time**: Llama 3 405B ≈ 54 days on 16,384 H100s

## Interview Tip

Know the three types of parallelism and when to use each: data parallel (default), tensor parallel (within node for latency), pipeline parallel (across nodes for memory). Mention FSDP/ZeRO as the practical choice that replaces naive data parallelism. Discuss checkpointing as critical for fault tolerance.
