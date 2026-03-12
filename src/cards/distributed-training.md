# Distributed Training

Techniques for training large ML models across multiple GPUs and nodes.

## Why Distributed Training?

- Large models (100B+ params) don't fit on a single GPU (80GB H100)
- GPT-4 class models require thousands of GPUs training for months

## Parallelism Strategies

| Strategy | How It Works | When to Use |
|----------|-------------|-------------|
| **Data Parallel** | Full model on each GPU, different data batches, sync gradients (AllReduce) | Model fits on one GPU |
| **FSDP / ZeRO** | Shard weights, gradients, optimizer state across GPUs. Gather on-demand. | Stage 3: ~Nx memory savings |
| **Tensor Parallel** | Split individual layers across GPUs (matrix multiply partitioned) | Within a node (needs NVLink) |
| **Pipeline Parallel** | Split model layers sequentially across GPUs | Across nodes (lower bandwidth OK) |

**Bubble problem**: In pipeline parallelism, GPUs idle waiting for upstream activations. Micro-batching reduces this.

## 3D Parallelism (Common in Practice)

Combine all three: TP within node (8 GPUs) x PP across nodes (4 stages) x DP across groups (N replicas).
Example: 256 GPUs = 8 TP x 4 PP x 8 DP

## Key Infrastructure

- **Checkpointing**: Save model state every N steps (1-2TB per checkpoint). Critical for fault recovery.
- **Mixed precision**: Forward pass in BF16 (fast), master weights in FP32. BF16 preferred over FP16 (no loss scaling needed).
- **Failure handling**: GPU failures common at scale. Checkpoint + restart is most common recovery strategy.

## Key Numbers

- **Communication overhead**: AllReduce for 175B params ~ 350GB per step per GPU
- **Training cost**: GPT-4 class ~ $50-100M in compute
- **Training time**: Llama 3 405B ~ 54 days on 16,384 H100s

## Interview Tip

Know the three types of parallelism and when to use each: data parallel (default), tensor parallel (within node), pipeline parallel (across nodes). Mention FSDP/ZeRO as the practical replacement for naive data parallelism. Discuss checkpointing for fault tolerance.
