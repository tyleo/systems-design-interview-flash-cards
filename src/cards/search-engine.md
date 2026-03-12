# Design: Search Engine

Designing a search system that indexes content and returns relevant results with low latency.

## Requirements

- **Functional**: Full-text search, autocomplete, filters, relevance ranking, spell correction
- **Non-functional**: <200ms query latency, <1min index freshness, high availability
- **Scale**: ~10B documents, ~10K queries/sec

## Inverted Index (Core Data Structure)

Maps **terms → list of documents** containing that term. Query "distributed systems" → intersect posting lists → matching docs.

## Pipeline

Crawl/Ingest → Tokenize, stem, remove stop words → Build inverted index → Replicate shards

Query → Parse → Search across shards (scatter-gather) → Merge + Rank → Results

## Relevance Ranking

| Signal | What It Measures |
|--------|-----------------|
| **BM25** | Improved TF-IDF — standard for Elasticsearch/Lucene |
| **PageRank** | Link authority (web search) |
| **Freshness** | Recency boost for time-sensitive queries |
| **User signals** | Click-through rate, dwell time |

## Autocomplete

- **Trie (prefix tree)**: Returns completions for prefix
- **Pre-computed**: Top completions per prefix cached in Redis (<50ms)
- **Update**: Async — aggregate popular queries, rebuild periodically

## Sharding

- **Document-based** (Elasticsearch default): Each shard holds a subset of documents. Query hits all shards, merge results. Simpler, better load distribution.
- **Term-based**: Each shard holds specific terms. Harder to rebalance.

## Key Decisions

- **Near real-time indexing**: New docs searchable within seconds
- **Index replication**: 1-2 replicas per shard for availability and read throughput
- **Caching**: Cache frequent queries in Redis, invalidate on index update

## Interview Tip

Know the inverted index cold. Discuss BM25 for ranking, document-based sharding, and scatter-gather (query all shards, merge results). Mention the trade-off between index freshness and query performance.
