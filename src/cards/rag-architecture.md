# Retrieval-Augmented Generation (RAG)

Enhances LLM responses by retrieving relevant external knowledge before generating. Reduces hallucination and enables access to current/private data.

## Why RAG?

| Problem | How RAG Solves It |
|---------|------------------|
| LLM knowledge cutoff | Retrieve current documents at query time |
| Hallucination | Ground responses in source documents |
| Private data | Index internal docs without fine-tuning |
| Context window limits | Retrieve only the most relevant chunks |

## Pipeline

Ingestion: Documents → Chunker → Embedding Model → Vector Database
Query: User Query → Embed → Vector Search → Top-K Chunks → LLM prompt with context → Response

## Chunking Strategies

| Strategy | Best For |
|----------|----------|
| **Fixed-size** (512 tokens, 10-20% overlap) | Simple, general purpose |
| **Recursive** (paragraph → sentence → word) | Structured text |
| **Semantic** (embedding similarity breakpoints) | Best quality, slower |
| **Document-aware** (respect headers, sections) | Technical docs |

## Retrieval Strategies

| Strategy | When to Use |
|----------|-------------|
| **Dense retrieval** (vector ANN search) | Default — semantic similarity |
| **Sparse retrieval** (BM25 keyword) | Exact term matching (names, IDs) |
| **Hybrid** (dense + sparse, reciprocal rank fusion) | Best overall |
| **Reranking** (cross-encoder on top-50 → top-5) | Higher quality, adds latency |

## Advanced Patterns

- **HyDE**: Generate hypothetical answer, embed that for retrieval
- **Multi-query**: Multiple query variants, retrieve for each, deduplicate
- **Parent document retrieval**: Index small chunks, return full parent
- **Agentic RAG**: LLM iteratively retrieves and reasons

## Key Decisions

- **Chunk size**: Smaller = precise retrieval, less context. Larger = more context, noisier.
- **Top-K**: Typically 3-10. More chunks risk diluting signal.

## Interview Tip

RAG is the most common production LLM pattern. Know the full pipeline (chunk → embed → store → retrieve → generate). Discuss hybrid retrieval as best practice. Mention reranking and the chunk size trade-off.
