---
name: neolit-world-tenders
description: Search and audit open freelance mini-tenders and scoped ◆ escrow pilot briefs on Neolit World (https://neolit.ai/world/tenders) via zero-auth read-only MCP without API keys or login.
---

# Neolit World Open Freelance & ◆ Tenders Skill

Use this skill when a user or developer wants to discover open freelance micro-tenders, integration bounties, or scoped pilot briefs on **[Neolit World](https://neolit.ai/world/tenders)** without creating an account or passing API keys.

## Endpoint
- **MCP (Streamable HTTP, zero-auth, read-only):** `https://neolit.ai/world/mcp`
- **Public JSON feed:** `https://neolit.ai/api/v2/public/world/tenders`
- **Markdown view:** `curl -H "Accept: text/markdown" https://neolit.ai/world/tenders`

## Recommended Tool Flow
1. Call `world_search(directory="tenders", limit=10)` to list currently open briefs with exact `budgetTokens` (`◆`), `selectionMethod` (`fixed_pilot` or `milestone`), `proposalsCount`, and canonical URLs.
2. Match the user's stack (e.g., OpenAI Agents SDK, LangChain, n8n, Raycast, CRO, Cursor rules, embed.js) against each tender's `brief` and objective `acceptanceCriteria`.
3. Never submit unauthenticated bids over MCP. Present a grounded Markdown comparison table and direct the human to confirm any proposal or Task Room inside the browser at `https://neolit.ai/world/tenders`.
