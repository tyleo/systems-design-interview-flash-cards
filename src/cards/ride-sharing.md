# Design: Ride-Sharing (Uber/Lyft)

Designing a system that matches riders with nearby drivers in real time.

## Requirements

- **Functional**: Request ride, match with nearby driver, real-time tracking, fare calculation
- **Non-functional**: Match latency <5s, location updates every 3-5s, high availability
- **Scale**: ~1M concurrent drivers, ~100K ride requests/min peak

## Geospatial Matching (Core Problem)

"Which available drivers are within 3km of this rider?"

| Approach | How It Works |
|----------|-------------|
| **Geohash** | Encode lat/lng into string prefix. Nearby points share prefixes. O(1) per cell. |
| **H3 (Uber's choice)** | Hexagonal grid. Uniform distances between neighbors. |
| **Quadtree** | Recursively divide 2D space. O(log n) search. |

## Key Components

**Location Service**: Drivers send GPS every 3-5s. Store in Redis (`GEOADD`/`GEORADIUS`). ~250K writes/sec. TTL — driver disappears if no update for 30s.

**Matching Service**: Find available drivers within expanding radius (1km → 3km → 5km). Rank by distance, ETA, rating. Offer to top driver (15s timeout), next on decline.

**Trip Service**: State machine `REQUESTED → MATCHED → EN_ROUTE → IN_PROGRESS → COMPLETED`. PostgreSQL for transactional data. WebSocket for real-time tracking.

**Fare Calculation**: Base + (distance x rate) + (time x rate). Surge pricing when demand/supply ratio exceeds threshold per geohash region.

## Storage

| Data | Store | Why |
|------|-------|-----|
| Driver locations | Redis (geospatial) | Fast writes, spatial queries |
| Trip data | PostgreSQL | Transactional |
| Trip history | DynamoDB / Cassandra | High volume, append-only |

## Interview Tip

The geospatial index is the centerpiece. Know geohash or H3 and how driver locations are stored/queried. Discuss the expanding radius search and surge pricing using demand/supply ratios per geographic cell.
