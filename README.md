# x402 Spend Guard

Evaluate an x402 payment quote and recent spend against supplied per-call, daily, payee, asset and retry policies before a wallet signs.

**Paid API:** `POST /v1/check` — 0.04 USDC on Base with x402. **Free example:** `GET /example`. **Health:** `GET /health`.

**Support development:** [Sponsor defcron](https://github.com/sponsors/defcron) or [Sponsor gptenv](https://github.com/sponsors/gptenv).


## Example request

```json
{
  "quote": {
    "network": "eip155:8453",
    "asset": "USDC",
    "pay_to": "0x1111111111111111111111111111111111111111",
    "amount_usdc": "0.04",
    "resource": "https://example.com/v1/tool"
  },
  "policy": {
    "per_call_usdc": "0.10",
    "daily_limit_usdc": "1.00",
    "allowed_payees": [
      "0x1111111111111111111111111111111111111111"
    ],
    "allowed_networks": [
      "eip155:8453"
    ],
    "allowed_assets": [
      "USDC"
    ]
  },
  "spent_today_usdc": "0.20",
  "prior_resource_calls": 0
}
```

## Deploy

Requires Node.js and a Cloudflare account. `npm ci`, then set a fresh public Base USDC recipient with `npx wrangler secret put PAY_TO` before `npm run deploy`. Paid routes fail closed until `PAY_TO` is configured. Never send a payment without the caller's explicit authorization.

## Scope and privacy

This is a policy calculation only; it never signs or sends a payment. The service returns a deterministic report and does not retain request bodies. Review all output before acting on it.

Contact: jeremy@jeremycarter.ca

MIT License.
