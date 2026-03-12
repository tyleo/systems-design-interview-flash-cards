# Probabilistic Data Structures

Space-efficient data structures that trade exactness for dramatically reduced memory usage. Used at scale when exact answers are too expensive.

## Bloom Filter

Answers: "Is this element in the set?" with **no false negatives** but possible **false positives**.

### How It Works
1. Initialize a bit array of size M (all zeros)
2. To add element: hash with K hash functions → set K bit positions to 1
3. To check element: hash with K functions → if all K positions are 1, "probably yes"; if any is 0, "definitely no"

```
Add "cat":  hash1("cat")=3, hash2("cat")=7 → bits[3]=1, bits[7]=1
Check "dog": hash1("dog")=3, hash2("dog")=5 → bits[3]=1, bits[5]=0 → NOT in set
Check "rat": hash1("rat")=3, hash2("rat")=7 → bits[3]=1, bits[7]=1 → MAYBE in set (false positive possible)
```

### Key Properties
- **Space**: ~10 bits per element for 1% false positive rate
- **Cannot remove elements** (use Counting Bloom Filter for that)
- **No false negatives**: If it says "no", it's definitely no

### Use Cases
- **Database**: Check if key exists before disk read (avoid unnecessary I/O)
- **CDN/Cache**: Quick check if content is cached before fetching
- **Spam filtering**: Check if URL/email is in blocklist
- **Web crawler**: Check if URL has been visited
- **Used by**: Cassandra (SSTable lookup), Chrome (safe browsing), Medium (article recommendations)

## HyperLogLog (HLL)

Estimates **cardinality** (count of distinct elements) using ~12KB of memory regardless of set size.

### How It Works
1. Hash each element
2. Count leading zeros in the hash — more leading zeros = rarer event = larger set
3. Track the maximum leading zeros seen across multiple "buckets"
4. Statistical estimation from these maximums

### Key Properties
- **Space**: ~12KB for billions of elements
- **Accuracy**: ±2% standard error
- **Mergeable**: Union two HLL sketches to get combined cardinality

### Use Cases
- **Analytics**: Count unique visitors, unique IPs, unique queries
- **Database**: `COUNT(DISTINCT column)` approximation at scale
- **Used by**: Redis (`PFADD` / `PFCOUNT`), BigQuery, Presto, Elasticsearch

## Count-Min Sketch

Estimates **frequency** of elements (how many times each item appeared) with possible over-counting.

### How It Works
- 2D array (D rows × W columns)
- D hash functions, one per row
- To add: increment position in each row
- To query: return minimum across all rows (minimizes over-counting)

### Key Properties
- **Space**: Fixed regardless of number of distinct elements
- **Accuracy**: Over-counts (never under-counts), error controllable by size
- **Use cases**: Top-K frequent items, trending topics, heavy hitters detection

## Comparison

| Structure | Question It Answers | Space | Error Type |
|-----------|-------------------|-------|-----------|
| **Bloom Filter** | "Is X in the set?" | ~10 bits/element | False positives only |
| **HyperLogLog** | "How many distinct elements?" | ~12KB total | ±2% |
| **Count-Min Sketch** | "How many times did X appear?" | Fixed (rows × cols) | Over-counts |
| **t-digest** | "What's the 99th percentile?" | ~few KB | ±0.5-1% at tails |

## Interview Tip

Mention Bloom filters when designing any system with expensive lookups (database, cache, distributed search). Mention HyperLogLog for "count distinct at scale" problems (unique users, unique events). The key selling point: these structures use **constant or near-constant memory** regardless of data volume, with well-understood error bounds.
