# Vector Databases

Specialized databases optimized for storing, indexing, and querying high-dimensional vectors (embeddings).

## Why Vector Databases?

Traditional databases index exact values (B-tree, hash). Vector databases solve **approximate nearest neighbor (ANN)** search — finding the most similar vectors in a high-dimensional space (768-4096 dimensions for modern embeddings).

## Key Indexing Algorithms

| Algorithm | How It Works | Trade-off |
|-----------|-------------|-----------|
| **HNSW** (Hierarchical Navigable Small World) | Multi-layer graph — greedy search from top layer to bottom | Best recall/speed balance, high memory |
| **IVF** (Inverted File Index) | Partition vectors into clusters, search only nearby clusters | Good for large datasets, tunable accuracy |
| **PQ** (Product Quantization) | Compress vectors into shorter codes, approximate distance | Low memory, lower accuracy |
| **Flat (brute force)** | Compare query against every vector | Perfect recall, O(n) — doesn't scale |

HNSW is the default choice for most production systems.

## Distance Metrics

| Metric | Use Case |
|--------|----------|
| **Cosine similarity** | Text embeddings (direction matters, not magnitude) |
| **Euclidean (L2)** | Image embeddings, spatial data |
| **Dot product** | When vectors are normalized (equivalent to cosine) |

## Major Systems

| Database | Type | Key Feature |
|----------|------|-------------|
| **Pinecone** | Managed cloud | Serverless, auto-scaling, simple API |
| **Weaviate** | Open source | Hybrid search (vector + keyword), GraphQL API |
| **Milvus** | Open source | GPU-accelerated, billion-scale |
| **Qdrant** | Open source | Filtering + vector search, Rust-based |
| **pgvector** | PostgreSQL extension | Add vectors to existing Postgres — simple, no new infra |
| **Chroma** | Open source | Lightweight, great for prototyping |

## Key Operations

```
# Store: embed document → store vector + metadata
collection.insert(id="doc_1", vector=[0.1, 0.3, ...], metadata={"source": "wiki"})

# Query: embed query → find similar vectors
results = collection.query(vector=query_embedding, top_k=10, filter={"source": "wiki"})
```

## Filtering (Metadata)

Most vector DBs support **pre-filtering** (filter then search) or **post-filtering** (search then filter). Pre-filtering is more efficient but can miss results at boundary. Some support hybrid approaches.

## Scaling

- **Sharding**: Partition vectors across nodes by hash or range
- **Replication**: Copy shards for read throughput and availability
- **Quantization**: Reduce memory footprint (32-bit float → 8-bit int) with ~2-5% recall loss
- **Billion-scale**: IVF+PQ or disk-based indexes (DiskANN)

## Interview Tip

Know HNSW as the default algorithm and cosine similarity as the default metric for text. Discuss the recall vs latency trade-off (more candidates searched = better recall, slower). For Anthropic context, connect to RAG: vector DB stores document embeddings, retrieves relevant context for LLM prompts.
