# Rate limits

| Limit | Window | Answer when over |
|---|---|---|
| 100 calls per key | 1 minute | `429 RATE_LIMITED` |
| 300 calls per IP address, any key or none | 1 minute | `429 IP_RATE_LIMITED` |

Each response carries the standard `RateLimit` headers (`RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`). On a 429, wait `RateLimit-Reset` seconds before you retry. The MCP endpoint shares the same limits.
