# Real-Time Collaborative Editing

How systems like Google Docs let multiple users edit the same document simultaneously.

## Two Main Approaches

### Operational Transformation (OT)
- Used by: **Google Docs**
- Each edit is an **operation** (insert char at position X, delete at Y)
- Server receives concurrent operations and **transforms** them to preserve intent
- Requires a **central server** to order operations
- Transformation adds <5ms latency per operation

**How it works**: If User A inserts "Hello" at position 0 and User B deletes character at position 3, the server transforms B's operation to account for A's insertion (position 3 → position 8).

### CRDTs (Conflict-Free Replicated Data Types)
- Used by: **Figma**, Yjs, Automerge
- Data structure that **merges automatically** without coordination
- Each element has a **unique ID** — no position-based conflicts
- Works **peer-to-peer** (no central server required)
- Supports **offline editing** — changes merge when reconnected

## OT vs CRDT

| Property | OT | CRDT |
|----------|-----|------|
| Server requirement | Central server needed | Can be peer-to-peer |
| Offline support | Limited | Excellent |
| Bandwidth | Lower (operations only) | Higher (metadata per element) |
| Complexity | Transformation functions | Data structure design |
| Best for | Text editing (Google Docs) | Complex objects (Figma), offline-first |

## Architecture (OT-based, Google Docs style)

```
Client A ──→ WebSocket ──→ Server (OT engine) ──→ WebSocket ──→ Client B
   ↑                          ↓
   └── optimistic local ──── persists to DB
        update
```

## Key Design Elements

- **Optimistic updates**: User sees their own edit immediately, server reconciles later
- **Cursor/selection sync**: Broadcast each user's cursor position
- **Conflict resolution**: Automatic via OT/CRDT — no manual merge
- **Persistence**: Periodically snapshot document state to database
- **Undo/Redo**: Must account for other users' operations (not just local history)
