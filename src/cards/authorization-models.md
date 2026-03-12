# Authorization Models

Frameworks for controlling what authenticated users can access. Authentication = who you are. Authorization = what you can do.

## Models Comparison

| Model | How It Works | Best For |
|-------|-------------|----------|
| **RBAC** (Role-Based) | Users → Roles → Permissions | Most applications, simple hierarchies |
| **ABAC** (Attribute-Based) | Policies evaluate attributes (user, resource, environment) | Complex, context-dependent rules |
| **ReBAC** (Relationship-Based) | Permissions based on relationships between entities | Social networks, shared documents |
| **ACL** (Access Control List) | Per-resource list of who can do what | File systems, simple per-object control |

## RBAC (Role-Based Access Control)

Most common model. Users are assigned roles, roles have permissions.

```
User "Alice" → Role "Editor" → Permissions: [read, write, publish]
User "Bob"   → Role "Viewer" → Permissions: [read]
```

- **Hierarchical RBAC**: Roles inherit from parent roles (Admin inherits Editor inherits Viewer)
- **Pros**: Simple, auditable, easy to manage
- **Cons**: Role explosion in complex systems (need role per team × resource type)

## ABAC (Attribute-Based Access Control)

Policies evaluate attributes at decision time. More flexible than RBAC.

```
Policy: Allow if:
  user.department == resource.department AND
  user.clearance >= resource.classification AND
  environment.time in business_hours
```

- **Pros**: Fine-grained, context-aware, no role explosion
- **Cons**: Complex policies, harder to audit, performance overhead
- **Standard**: XACML (XML-based, verbose), Cedar (AWS, modern)

## ReBAC (Relationship-Based Access Control)

Permissions derived from the graph of relationships between entities.

```
Document "doc_1" ← owner ← User "Alice"  → Alice can edit
Document "doc_1" ← parent ← Folder "F1" ← viewer ← User "Bob"  → Bob can view
```

- **Used by**: Google Zanzibar (Google Docs, Drive), AuthZed (SpiceDB)
- **Pros**: Natural for collaborative apps, inherited permissions via graph
- **Cons**: Graph traversal latency, complex to reason about

## Google Zanzibar (Industry Standard)

Google's authorization system handling trillions of access checks per second.

- **Tuple-based**: `(user, relation, object)` — e.g., `(alice, editor, doc:1)`
- **Check**: "Does alice have edit permission on doc:1?" → traverse relation graph
- **Key innovation**: Consistent snapshot reads using timestamps — avoids stale permission checks after updates

## Implementation Architecture

```
Request → API Gateway → Auth Service → Authorization Decision
                            ↓
                    Policy Engine (evaluate rules)
                            ↓
                    Permission Store (roles/relationships)
                            ↓
                    Cache (Redis — hot permissions)
```

## Key Design Decisions

| Decision | Options | Recommendation |
|----------|---------|---------------|
| **Where to enforce** | Gateway vs service | Both — gateway for coarse, service for fine-grained |
| **Caching** | Cache permissions in Redis | Yes, with short TTL (revocation latency trade-off) |
| **Evaluation** | Centralized service vs embedded library | Centralized for consistency, embedded for latency |
| **Audit** | Log all access decisions | Yes — compliance and debugging |

## Interview Tip

Default to RBAC for most systems — it's simple and covers 80% of cases. Mention ABAC when the interviewer asks about complex rules (e.g., "users can only access data in their department during business hours"). Mention Zanzibar/ReBAC for collaborative document or social graph systems. Always separate authentication (who) from authorization (what).
