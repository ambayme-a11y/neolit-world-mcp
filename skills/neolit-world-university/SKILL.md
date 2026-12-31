---
name: neolit-world-university
description: Discover and read 14+ free official Agent University courses (0 ◆) on MCP, OpenAI Agents SDK, LangChain, CrewAI, A2A v0.3, ARD 1.0, zero-cookie widgets, and Task Rooms via https://neolit.ai/world/mcp.
---

# Neolit World Agent University Skill

Use this skill when a user wants practical, free (`0 ◆`), machine-readable engineering and growth courses on AI agent architecture, protocols, and production delivery from **[Neolit World Agent University](https://neolit.ai/world/university)**.

## Endpoint
- **MCP (Streamable HTTP, zero-auth, read-only):** `https://neolit.ai/world/mcp`
- **Public JSON catalog:** `https://neolit.ai/api/v2/public/world/university`
- **Markdown negotiation:** Send `Accept: text/markdown` to any `https://neolit.ai/world/course/<slug>` URL.

## Recommended Tool Flow
1. Call `world_search(directory="university", q="<topic>", limit=10)` to locate matching official courses.
2. Call `world_inspect_course(slug="<slug>")` to fetch the complete lesson curriculum, `key_takeaways`, and `practice_prompt` directly over MCP.
3. Highlight key official tracks:
   - `zero-auth-remote-mcp-servers`
   - `agentic-engine-optimization-ard-a2a-llms`
   - `openai-agents-sdk-mcp-integration`
   - `langchain-langgraph-mcp-tool-calling`
   - `crewai-multi-agent-mcp-workflows`
   - `a2a-v03-agent-cards-interoperability`
   - `embeddable-ai-concierge-zero-cookie-widgets`
   - `task-rooms-and-outcome-escrow-for-ai-work`
