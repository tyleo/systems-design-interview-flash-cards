# Probabilistic Data Structures

Space-efficient structures that trade exactness for dramatically reduced memory. Used at scale when exact answers are too expensive.

## Bloom Filter

Answers: "Is X in the set?" — **no false negatives**, possible **false positives**.

- Bit array of size M. K hash functions set K positions to 1 on insert.
- Check: if all K positions are 1, "probably yes"; if any is 0, "definitely no"
- **Space**: ~10 bits per element for 1% false positive rate
- **Cannot remove elements** (use Counting Bloom Filter for that)
- **Used by**: Cassandra (SSTable lookup), Chrome (safe browsing), CDN cache checks

## HyperLogLog (HLL)

Estimates **count of distinct elements** using ~12KB regardless of set size.

- Hash elements, count leading zeros → statistical estimation of cardinality
- **Accuracy**: +/-2% standard error
- **Mergeable**: Union two HLL sketches for combined cardinality
- **Used by**: Redis (`PFADD`/`PFCOUNT`), BigQuery, Elasticsearch

## Count-Min Sketch

Estimates **frequency** of elements (how many times each appeared). Over-counts, never under-counts.

- 2D array (D rows x W columns), D hash functions
- Insert: increment position in each row. Query: return minimum across rows.
- **Use cases**: Top-K frequent items, trending topics, heavy hitters

## Comparison

| Structure | Question | Space | Error Type |
|-----------|---------|-------|-----------|
| **Bloom Filter** | "Is X in the set?" | ~10 bits/element | False positives only |
| **HyperLogLog** | "How many distinct?" | ~12KB total | +/-2% |
| **Count-Min Sketch** | "How often did X appear?" | Fixed (rows x cols) | Over-counts |

## Interview Tip

Mention Bloom filters for expensive lookups (database, cache, search). HyperLogLog for "count distinct at scale." Key selling point: **constant or near-constant memory** regardless of data volume, with well-understood error bounds.
