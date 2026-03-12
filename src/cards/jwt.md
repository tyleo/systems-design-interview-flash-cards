# JWT (JSON Web Tokens)

A **token format** — not an auth framework. Self-contained, stateless tokens.

## Structure

```
Header.Payload.Signature
```

- **Header**: Algorithm + token type
- **Payload**: Claims (user ID, roles, expiry)
- **Signature**: Cryptographic verification (HMAC or RSA/ECDSA)

## Pros & Cons

| Pros | Cons |
|------|------|
| Stateless — no server-side session store | Can't be revoked easily (until expiry) |
| Contains user info (no DB lookup) | Payload is readable (base64, not encrypted) |
| Works across services/domains | Token size grows with claims |
