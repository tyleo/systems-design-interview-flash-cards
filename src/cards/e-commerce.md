# Design: E-Commerce Platform (Amazon)

Designing a system for browsing products, managing inventory, and processing orders at scale.

## Requirements

- **Functional**: Product catalog, search, cart, checkout, payment, order tracking, inventory
- **Non-functional**: Checkout availability >99.99%, no overselling, low latency browsing
- **Scale**: ~100M products, ~10K orders/sec peak (Black Friday)

## Inventory: Preventing Overselling (Core Challenge)

| Approach | How It Works | Trade-off |
|----------|-------------|-----------|
| **Pessimistic locking** | `SELECT ... FOR UPDATE` | Safe, serializes requests per item |
| **Optimistic locking** | `UPDATE WHERE version = X` | Higher throughput, retries on conflict |
| **Reservation pattern** | Hold inventory with TTL, release if not purchased | Best UX, more complex |

**Reservation** (preferred): Add to cart → reserve (decrement available, increment reserved, 15 min TTL) → checkout converts to sold → timeout releases back.

## Order Processing

- Use **saga pattern**: Order → Payment → Inventory Confirm → Fulfillment
- Each step has a compensating action for rollback
- Status: `PENDING → PAYMENT_PROCESSING → CONFIRMED → SHIPPED → DELIVERED`

## Product Catalog & Search

- **Catalog**: PostgreSQL for product data
- **Search**: Elasticsearch for full-text, faceted filtering, autocomplete
- **Sync**: CDC from PostgreSQL → Elasticsearch
- **Caching**: Redis for hot product pages

## Storage

| Data | Store | Why |
|------|-------|-----|
| Products | PostgreSQL + Elasticsearch | Relational + full-text search |
| Inventory | PostgreSQL (strong consistency) | Cannot oversell |
| Orders | PostgreSQL | Transactional |
| Cart | Redis | Ephemeral, fast |
| Images | S3 + CDN | Large files, global delivery |

## Interview Tip

The inventory problem is the core challenge. Always discuss the reservation pattern with TTL. Show you understand the saga pattern for distributed checkout. Mention CDC to keep Elasticsearch in sync with the product catalog.
