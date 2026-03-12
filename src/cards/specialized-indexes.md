# Specialized Database Indexes

Beyond B-Tree and LSM Tree, databases offer purpose-built indexes for specific query patterns.

| Type | Use Case | Example |
|------|----------|---------|
| **Full-text (inverted index)** | Search | Elasticsearch, PostgreSQL GIN |
| **Geospatial** | Location queries | PostGIS, MongoDB 2dsphere |
| **Hash** | Exact equality lookups | Redis, PostgreSQL hash index |
| **Bitmap** | Low-cardinality columns | Oracle, PostgreSQL |

## Key Trade-offs

All indexes speed up reads at the cost of slower writes and extra storage. Choose based on your query patterns:

- **Full-text**: Tokenizes text, builds inverted index mapping terms → documents. Supports relevance scoring.
- **Geospatial**: Uses R-trees or similar structures for "find all points within X km" queries.
- **Hash**: O(1) exact lookups but no range queries or sorting.
- **Bitmap**: Efficient for columns with few distinct values (e.g., status, gender). Fast AND/OR across multiple bitmap indexes.
