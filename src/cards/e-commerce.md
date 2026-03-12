# Design: E-Commerce Platform (Amazon)

Designing a system for browsing products, managing inventory, and processing orders at scale.

## Requirements

- **Functional**: Product catalog, search, shopping cart, checkout, payment, order tracking, inventory management
- **Non-functional**: Checkout availability >99.99%, no overselling, low latency catalog browsing
- **Scale**: ~100M products, ~10K orders/sec peak (Black Friday)

## Architecture

```
Client → CDN (static assets) → API Gateway → Microservices
                                                  ↓
                                    ┌─────────────┼─────────────┐
                                Catalog      Cart/Order      Inventory
                                Service       Service         Service
                                    ↓            ↓               ↓
                               Elasticsearch  PostgreSQL     PostgreSQL
                               + PostgreSQL   + Redis cart   (strong consistency)
```

## Key Design Challenges

### 1. Inventory: Preventing Overselling

The hardest problem. Two approaches:

| Approach | How It Works | Trade-off |
|----------|-------------|-----------|
| **Pessimistic locking** | `SELECT ... FOR UPDATE` — lock row during checkout | Safe, but serializes requests per item |
| **Optimistic locking** | Version column — `UPDATE WHERE version = X` | Higher throughput, retries on conflict |
| **Reservation pattern** | Temporarily hold inventory, release if not purchased within timeout | Best UX, more complex |

**Reservation pattern** (preferred):
1. User adds to cart → reserve inventory (decrement available, increment reserved)
2. Reservation has TTL (e.g., 15 min)
3. Checkout completes → convert reserved to sold
4. Timeout/abandon → release reserved back to available

### 2. Shopping Cart

- **Logged-in users**: Persist in Redis (hash: `cart:{user_id}` → `{product_id: qty}`)
- **Guest users**: Client-side (localStorage) or session-based
- **Merge on login**: Combine guest cart with persisted cart

### 3. Order Processing

```
Cart → Order Service → Payment Service → Inventory Confirm → Order Created
                            ↓ (fail)                            ↓
                        Rollback reservation            Fulfillment Pipeline
                                                    (warehouse → shipping → delivery)
```

- Use **saga pattern** for distributed transaction across services
- Each step has a compensating action for rollback
- Order status: `PENDING → PAYMENT_PROCESSING → CONFIRMED → SHIPPED → DELIVERED`

### 4. Product Catalog & Search

- **Catalog**: PostgreSQL for product data (relational — categories, attributes, pricing)
- **Search**: Elasticsearch for full-text search, faceted filtering, autocomplete
- **Sync**: CDC (Change Data Capture) from PostgreSQL → Elasticsearch
- **Caching**: Redis for hot product pages, category listings

## Storage

| Data | Store | Why |
|------|-------|-----|
| Products | PostgreSQL + Elasticsearch | Relational + full-text search |
| Inventory | PostgreSQL (strong consistency) | Cannot oversell |
| Orders | PostgreSQL | Transactional, relational |
| Cart | Redis | Ephemeral, fast reads/writes |
| Product images | S3 + CDN | Large files, global delivery |
| Order history | DynamoDB | High volume, query by user |

## Scaling for Peak Traffic (Black Friday)

- **Pre-warm caches**: Load popular products into Redis before event
- **Static content**: Serve product pages from CDN (invalidate on price change)
- **Queue checkout**: Under extreme load, queue checkout requests (show "processing" to user)
- **Database read replicas**: Scale catalog reads horizontally
- **Inventory sharding**: Shard by product category or warehouse region

## Interview Tip

The inventory problem is the core challenge. Always discuss the reservation pattern with TTL. Show you understand the saga pattern for distributed checkout across payment + inventory + order services. Mention that you'd use CDC to keep Elasticsearch in sync with the product catalog.
