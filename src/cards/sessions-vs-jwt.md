# Sessions vs JWT

Two approaches to maintaining user state across requests.

**Authentication** (AuthN): Who are you? **Authorization** (AuthZ): What can you do?

## Comparison

| Property | Sessions | JWT |
|----------|---------|-----|
| Storage | Server-side (Redis, DB) | Client-side (cookie, header) |
| Revocation | Easy (delete session) | Hard (need blocklist) |
| Scalability | Needs shared session store | Stateless, any server can validate |
| Size | Small cookie (session ID) | Larger (contains claims) |
