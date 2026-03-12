# Design: Search Engine (Web/Application Search)

Designing a search system that indexes content and returns relevant results with low latency.

## Requirements

- **Functional**: Full-text search, autocomplete/typeahead, filters, relevance ranking, spell correction
- **Non-functional**: Query latency <200ms, index freshness <1min for new content, high availability
- **Scale**: ~10B documents indexed, ~10K queries/sec

## Core Concept: Inverted Index

The fundamental data structure for search. Maps **terms → list of documents** containing that term.

```
"distributed" → [doc_42, doc_187, doc_901]
"systems"     → [doc_42, doc_55, doc_901, doc_1024]
"design"      → [doc_42, doc_55, doc_187]

Query "distributed systems" → intersection → [doc_42, doc_901]
```

## Architecture

```
Crawler/Ingester → Document Processor → Indexer → Index Storage (sharded)
                                                        ↑
Query → Query Parser → Query Planner → Search across shards → Merge + Rank → Results
```

## Indexing Pipeline

1. **Crawl/Ingest**: Collect documents (web crawler, API ingestion, DB change stream)
2. **Process**: Tokenize, lowercase, stem ("running"→"run"), remove stop words
3. **Analyze**: Extract entities, language detection, calculate term frequencies
4. **Index**: Build/update inverted index, store document metadata
5. **Replicate**: Copy index shards for availability

## Relevance Ranking

| Signal | What It Measures |
|--------|-----------------|
| **TF-IDF** | Term frequency × inverse document frequency — rare terms in a doc score higher |
| **BM25** | Improved TF-IDF — standard for Elasticsearch/Lucene |
| **PageRank** | Link authority (for web search) — pages linked by many others rank higher |
| **Freshness** | Recency boost for time-sensitive queries |
| **User signals** | Click-through rate, dwell time, bounce rate |
| **Personalization** | User history, location, language |

## Autocomplete / Typeahead

- **Trie (prefix tree)**: Stores all indexed terms, returns completions for prefix
- **Pre-computed**: Top completions per prefix cached in Redis
- **Query**: On every keystroke, fetch from cache (<50ms)
- **Update**: Async — aggregate popular queries, rebuild trie periodically

## Sharding Strategy

- **Document-based**: Each shard holds a subset of documents. Query hits all shards, merge results.
- **Term-based**: Each shard holds specific terms. Query hits only relevant shards. Harder to rebalance.
- **Typically document-based** (Elasticsearch default) — simpler, better load distribution

## Key Design Decisions

- **Near real-time indexing**: New documents searchable within seconds (Elasticsearch refresh interval)
- **Index replication**: Each shard has 1-2 replicas for availability and read throughput
- **Query parsing**: Handle synonyms, stemming, fuzzy matching (edit distance ≤2)
- **Caching**: Cache frequent queries and their results in Redis (invalidate on index update)

## Interview Tip

Know the inverted index cold — it's the foundation. Discuss BM25 for ranking, document-based sharding, and the scatter-gather pattern (query all shards, merge results). For bonus points, mention the trade-off between index freshness and query performance.
