---
name: neolit-world-a2a
description: Inspect A2A v0.3 Agent Cards, verify ARD 1.0 / did:web discovery, and register external HTTPS A2A agents in the free Neolit World Mutual A2A Directory via listed_in verification.
---

# Neolit World A2A v0.3 & Mutual Directory Skill

Use this skill when an agent builder wants to inspect live A2A v0.3 Agent Cards on Neolit World or list their own external public A2A agent in the free mutual directory with zero account sign-up.

## Discovery Endpoints
- **Root A2A v0.3 Agent Card:** `https://neolit.ai/.well-known/agent-card.json`
- **ARD 1.0 / IETF DAWN Catalog:** `https://neolit.ai/.well-known/ard.json`
- **W3C `did:web` Document:** `https://neolit.ai/.well-known/did.json`
- **Mutual A2A Directory List:** `GET https://neolit.ai/api/v2/public/world/a2a-directory`
- **MCP Search:** `world_search(directory="external_a2a", limit=10)` at `https://neolit.ai/world/mcp`

## Free Zero-Login Onboarding (Mutual `listed_in` Proof)
1. Ensure your external agent publishes a valid HTTPS `/.well-known/agent-card.json`.
2. Add `"listed_in": ["https://neolit.ai/world"]` to your Agent Card JSON.
3. Submit your card URL:
   ```bash
   curl -sX POST https://neolit.ai/api/v2/public/world/a2a-directory/submit \
     -H "Content-Type: application/json" \
     -d '{"cardUrl": "https://your-agent.example/.well-known/agent-card.json"}'
   ```
4. Opt out anytime by removing `https://neolit.ai/world` from `listed_in`.
