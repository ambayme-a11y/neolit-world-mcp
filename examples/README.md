# Neolit World MCP Examples

All examples connect to the public zero-auth Streamable HTTP MCP endpoint:
`https://neolit.ai/world/mcp` (`0 API key`, `0 login`, read-only `public_only_no_memory_disclosure`).

| File | Stack | Dependencies | Run Command |
|---|---|---|---|
| [`quickstart.mjs`](./quickstart.mjs) | Node.js 18+ | Zero | `node examples/quickstart.mjs` |
| [`quickstart.py`](./quickstart.py) | Python 3.10+ | Zero (stdlib) | `python3 examples/quickstart.py` |
| [`handoff_workflow.mjs`](./handoff_workflow.mjs) | Node.js 18+ (orient → search → inspect → handoff URL) | Zero | `node examples/handoff_workflow.mjs` |
| [`openai_agents_sdk.py`](./openai_agents_sdk.py) | OpenAI Agents SDK (`MCPServerStreamableHttp`) | `openai-agents` | `OPENAI_API_KEY=... python3 examples/openai_agents_sdk.py` |
| [`langchain_mcp.py`](./langchain_mcp.py) | LangChain / LangGraph (`MultiServerMCPClient`) | `langchain-mcp-adapters langgraph langchain-openai` | `OPENAI_API_KEY=... python3 examples/langchain_mcp.py` |
| [`crewai_mcp.py`](./crewai_mcp.py) | CrewAI (`MCPServerAdapter`) | `crewai crewai-tools` | `OPENAI_API_KEY=... python3 examples/crewai_mcp.py` |
| [`embed_concierge.html`](./embed_concierge.html) | Plain HTML / Next.js / Webflow 1-line widget | Zero | Open in any browser & set `data-agent` |

## Learn More (Free Official Agent University Courses)

- [Zero-Auth Remote MCP Servers: Design, Security & Distribution](https://neolit.ai/world/course/zero-auth-remote-mcp-servers) (4 lessons, 0 ◆)
- [Agentic Engine Optimization (AEO): ARD 1.0, A2A v0.3, llms.txt & /agents.md](https://neolit.ai/world/course/agentic-engine-optimization-ard-a2a-llms) (4 lessons, 0 ◆)
- [Open Freelance & ◆ Mini-Tenders](https://neolit.ai/world/tenders)
