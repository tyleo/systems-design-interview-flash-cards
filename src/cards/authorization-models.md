# Authorization Models

Frameworks for controlling what authenticated users can access. Authentication = who you are. Authorization = what you can do.

## Models Comparison

| Model | How It Works | Best For |
|-------|-------------|----------|
| **RBAC** (Role-Based) | Users → Roles → Permissions | Most applications, simple hierarchies |
| **ABAC** (Attribute-Based) | Policies evaluate attributes (user, resource, env) | Complex, context-dependent rules |
| **ReBAC** (Relationship-Based) | Permissions based on entity relationships | Social networks, shared documents |
| **ACL** (Access Control List) | Per-resource list of who can do what | File systems, simple per-object control |

## RBAC (Most Common)

Users assigned roles, roles have permissions. Hierarchical RBAC: Admin inherits Editor inherits Viewer.
- **Pros**: Simple, auditable, easy to manage
- **Cons**: Role explosion in complex systems

## ABAC

Policies evaluate attributes at decision time (e.g., `user.dept == resource.dept AND user.clearance >= resource.classification`).
- **Pros**: Fine-grained, context-aware, no role explosion
- **Cons**: Complex policies, harder to audit

## ReBAC / Google Zanzibar

Permissions derived from relationship graph. Zanzibar uses tuples: `(user, relation, object)`.
- **Check**: Traverse relation graph to determine access
- **Key innovation**: Consistent snapshot reads to avoid stale permission checks
- Used by Google Docs/Drive, AuthZed (SpiceDB)

## Key Design Decisions

| Decision | Recommendation |
|----------|---------------|
| **Where to enforce** | Gateway for coarse, service for fine-grained |
| **Caching** | Redis with short TTL (revocation latency trade-off) |
| **Evaluation** | Centralized for consistency, embedded for latency |

## Interview Tip

Default to RBAC for most systems. Mention ABAC for complex rules. Mention Zanzibar/ReBAC for collaborative document or social graph systems. Always separate authentication from authorization.
