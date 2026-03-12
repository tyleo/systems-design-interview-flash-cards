# Connection Pooling

Reuses database connections instead of creating new ones per request. Critical for performance at scale.

## The Problem

- Creating a DB connection is expensive: TCP handshake + TLS + auth = **10-50ms**
- PostgreSQL spawns a **new OS process per connection** (heavy context switching)
- Without pooling, 1,000 concurrent requests = 1,000 DB connections = system overload
- Most DBs have a max_connections limit (PostgreSQL default: **100**)

## How Connection Pools Work

1. Pool creates N connections to DB at startup
2. App requests a connection → pool hands one out
3. App finishes → returns connection to pool (not closed)
4. If pool is empty → request waits or pool creates new connection (up to max)

## Two Levels of Pooling

### Application-Side (In-Process)

| Pool | Language | Notes |
|------|----------|-------|
| **HikariCP** | Java | Extremely fast, widely used |
| **c3p0** | Java | Older, feature-rich |
| **SQLAlchemy Pool** | Python | Built into SQLAlchemy |
| **pgx pool** | Go | Go-native PostgreSQL driver |

- Reuses connections within one application instance
- Each app instance has its own pool

### External Proxy (Middleware)

| Pool | Notes |
|------|-------|
| **PgBouncer** | Lightweight, PostgreSQL-specific. Transaction or session pooling. |
| **pgpool-II** | PostgreSQL. Also does load balancing and replication. |
| **RDS Proxy** | AWS managed. Works with RDS/Aurora. Great for Lambda. |
| **ProxySQL** | MySQL-focused proxy with connection pooling. |

- Sits between all app instances and the database
- Multiplexes many app connections → fewer DB connections
- Essential for serverless (Lambda creates many short-lived connections)

## Key Configuration

| Parameter | Guidance |
|-----------|---------|
| **Min pool size** | Enough for baseline traffic |
| **Max pool size** | Don't exceed DB max_connections across all instances |
| **Idle timeout** | Close idle connections to free resources |
| **Connection lifetime** | Recycle connections periodically (avoid stale connections) |

## Rule of Thumb

Total max pool size across all instances + admin buffer < DB max_connections
