# Design: Ride-Sharing (Uber/Lyft)

Designing a system that matches riders with nearby drivers in real time.

## Requirements

- **Functional**: Request ride, match with nearby driver, real-time tracking, fare calculation, trip history
- **Non-functional**: Match latency <5s, location updates every 3-5s, high availability
- **Scale**: ~1M concurrent drivers, ~100K ride requests/min in peak

## The Core Problem: Geospatial Matching

Need to efficiently answer: "Which available drivers are within 3km of this rider?"

| Approach | How It Works | Performance |
|----------|-------------|-------------|
| **Geohash** | Encode lat/lng into string prefix. Nearby points share prefixes. Query by prefix. | O(1) lookup per cell |
| **Quadtree** | Recursively divide 2D space into quadrants. Search neighboring cells. | O(log n) search |
| **H3 (Uber's choice)** | Hexagonal hierarchical grid. Uniform distances between neighbors. | O(1) per cell, better than geohash for distance |
| **R-tree** | Bounding rectangle index (PostGIS). | Good for complex spatial queries |

## Architecture

```
Driver App → Location Service → Driver Location Store (Redis + geospatial index)
                                         ↑
Rider App → Ride Service → Matching Service → finds nearby drivers → Dispatch
                                                                        ↓
                                                              Trip Service → Fare Calculation
```

## Key Components

### Location Service
- Drivers send GPS updates every 3-5 seconds
- Store in Redis using `GEOADD` / `GEORADIUS` (built-in geospatial support)
- ~1M drivers × update every 4s = ~250K writes/sec
- TTL on entries — driver disappears if no update for 30s

### Matching Service
1. Rider requests ride → find all available drivers within radius (expanding search: 1km → 3km → 5km)
2. Rank candidates by: distance, ETA, driver rating, acceptance rate
3. Send ride offer to top driver → wait for accept/decline (timeout 15s)
4. If declined → offer to next driver

### Trip Service
- State machine: `REQUESTED → MATCHED → DRIVER_EN_ROUTE → IN_PROGRESS → COMPLETED`
- Store trip in PostgreSQL (transactional — fare, payment)
- Real-time tracking: driver location streamed to rider via WebSocket

### Fare Calculation
- Base fare + (distance × per-km rate) + (time × per-min rate)
- **Surge pricing**: When demand/supply ratio exceeds threshold in a geohash region
- ETA estimation: Graph-based routing (Dijkstra/A*) on road network, or pre-computed via ML model

## Storage

| Data | Store | Why |
|------|-------|-----|
| Driver locations | Redis (geospatial) | Fast writes, spatial queries |
| Trip data | PostgreSQL | Transactional, relational |
| User profiles | PostgreSQL + cache | Low volume |
| Trip history | DynamoDB / Cassandra | High volume, append-only |
| Road network | Graph DB / in-memory | Routing calculations |

## Scaling Considerations

- **Location updates**: Shard Redis by city/region
- **Matching**: Per-city matching service instances (rides don't cross cities)
- **Supply/demand**: Real-time dashboards per geohash cell for surge pricing
- **Peak handling**: Auto-scale matching workers, degrade gracefully (increase search radius, relax ETA)

## Interview Tip

The geospatial index is the centerpiece. Know geohash or H3 and how driver locations are stored/queried. Discuss the matching algorithm, the expanding radius search, and how surge pricing uses demand/supply ratios per geographic cell.
