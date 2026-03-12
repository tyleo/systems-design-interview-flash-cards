# OAuth 2.0

An **authorization framework** that lets third-party apps access resources on behalf of a user.

## Key Components

- **Resource Owner**: The user
- **Client**: The app requesting access
- **Authorization Server**: Issues tokens (e.g., Auth0, Cognito)
- **Resource Server**: The API being accessed

## Common Flows

| Flow | Use Case |
|------|----------|
| **Authorization Code** | Server-side web apps (most secure) |
| **Authorization Code + PKCE** | Mobile/SPA apps (no client secret) |
| **Client Credentials** | Service-to-service (no user involved) |

## Interview Tip

OAuth 2.0 is for **authorization** (granting access), not authentication. OpenID Connect (OIDC) adds an authentication layer on top of OAuth 2.0.
