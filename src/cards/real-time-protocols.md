# Real-Time Communication Protocols

Protocols for pushing data from server to client, or bidirectional real-time communication.

## WebSockets

- Full-duplex over single TCP connection
- Low overhead after handshake (no HTTP headers per message)
- Handles high bandwidth on a single connection
- **Gotcha**: No auto-reconnect — must implement reconnection logic
- **Gotcha**: Load balancing requires sticky sessions or Layer 4 LB
- Use for: Chat, multiplayer games, collaborative editing

## Server-Sent Events (SSE)

- Unidirectional: server pushes to client
- Built on HTTP — works through firewalls and proxies
- **Auto-reconnect** built into the spec
- Lightweight and simple
- Use for: Live scores, stock tickers, log streaming, LLM token streaming

## Long Polling

- Client sends request, server holds it until data is available or timeout
- Simple to implement, no special protocol needed
- **Gotcha**: Inefficient — many open connections, high overhead
- Use for: Fallback when WebSockets/SSE not available

## Comparison

| Protocol | Direction | Connection | Best For |
|----------|-----------|------------|----------|
| WebSockets | Bidirectional | Persistent | Chat, gaming, collaboration |
| SSE | Server → Client | Persistent | Live feeds, notifications, streaming |
| Long Polling | Request-response | Repeated | Simple real-time when WS/SSE unavailable |
