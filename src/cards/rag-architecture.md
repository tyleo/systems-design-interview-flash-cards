# Retrieval-Augmented Generation (RAG)

Architecture pattern that enhances LLM responses by retrieving relevant external knowledge before generating an answer. Reduces hallucination and enables LLMs to access up-to-date or private data.

## Why RAG?

| Problem | How RAG Solves It |
|---------|------------------|
| LLM knowledge cutoff | Retrieve current documents at query time |
| Hallucination | Ground responses in actual source documents |
| Private/proprietary data | Index internal docs without fine-tuning |
| Context window limits | Retrieve only the most relevant chunks |

## Basic RAG Pipeline

```
Ingestion:  Documents → Chunker → Embedding Model → Vector Database

Query:      User Query → Embedding Model → Vector Search → Top-K Chunks
                                                               ↓
            LLM ← Prompt: "Given this context: {chunks}, answer: {query}"
                                                               ↓
                                                          Response
```

## Ingestion Pipeline

### 1. Chunking Strategies

| Strategy | How It Works | Best For |
|----------|-------------|----------|
| **Fixed-size** | Split every N tokens (e.g., 512) with overlap | Simple, general purpose |
| **Recursive** | Split by paragraph → sentence → word as needed | Structured text |
| **Semantic** | Use embedding similarity to find natural breakpoints | Best quality, slower |
| **Document-aware** | Respect headers, sections, code blocks | Technical documentation |

Typical chunk size: 256-1024 tokens with 10-20% overlap.

### 2. Embedding

- Model: OpenAI `text-embedding-3-large`, Cohere `embed-v3`, or open-source (e5, BGE)
- Dimension: 768-3072 depending on model
- Store vector + metadata (source, page, section) in vector database

## Retrieval Strategies

| Strategy | How It Works | When to Use |
|----------|-------------|-------------|
| **Dense retrieval** | Embed query → ANN search in vector DB | Default — semantic similarity |
| **Sparse retrieval** | BM25 keyword search | Exact term matching (names, IDs) |
| **Hybrid** | Combine dense + sparse scores (reciprocal rank fusion) | Best overall — covers both semantic and lexical |
| **Reranking** | Retrieve top-50, then rerank with cross-encoder to get top-5 | Higher quality, adds latency |

## Advanced RAG Patterns

- **Query transformation**: Rewrite user query for better retrieval (HyDE — generate hypothetical answer, embed that instead)
- **Multi-query**: Generate multiple query variants, retrieve for each, deduplicate
- **Parent document retrieval**: Index small chunks, but return the full parent document for context
- **Self-RAG**: LLM decides when to retrieve and evaluates retrieval quality
- **Agentic RAG**: LLM iteratively retrieves, reasons, and retrieves more if needed

## Evaluation Metrics

| Metric | What It Measures |
|--------|-----------------|
| **Retrieval recall** | % of relevant documents in top-K results |
| **Answer faithfulness** | Is the answer grounded in retrieved context? |
| **Answer relevance** | Does the answer address the question? |
| **Context precision** | Are retrieved chunks actually relevant? |

## Key Design Decisions

- **Chunk size**: Smaller = more precise retrieval, less context. Larger = more context, noisier.
- **Top-K**: More chunks = more context but risk diluting signal. Typically 3-10.
- **Embedding model**: Trade-off between quality and latency/cost.
- **Index freshness**: How quickly new documents become searchable.

## Interview Tip

RAG is the most common production pattern for LLM applications. Know the full pipeline (chunk → embed → store → retrieve → generate). Discuss hybrid retrieval (dense + sparse) as a best practice. For bonus points, mention reranking and the chunk size trade-off.
