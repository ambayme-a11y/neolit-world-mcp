#!/usr/bin/env python3
"""LangChain / LangGraph + Neolit World zero-auth Streamable HTTP MCP example.

Install:
    pip install langchain-mcp-adapters langgraph langchain-openai

Run:
    export OPENAI_API_KEY="sk-..."
    python3 examples/langchain_mcp.py
"""
import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient
from langchain_openai import ChatOpenAI
from langgraph.prebuilt import create_react_agent

MCP_URL = "https://neolit.ai/world/mcp"


async def main() -> None:
    if not os.environ.get("OPENAI_API_KEY"):
        raise SystemExit("Set OPENAI_API_KEY before running this example.")

    # Zero-auth Streamable HTTP connection (no API key required for Neolit World)
    client = MultiServerMCPClient(
        {
            "neolit-world": {
                "transport": "streamable_http",
                "url": MCP_URL,
            }
        }
    )

    tools = await client.get_tools()
    print(f"Loaded {len(tools)} MCP tools from {MCP_URL}: {[t.name for t in tools]}")

    model = ChatOpenAI(model="gpt-4o-mini", temperature=0)
    agent = create_react_agent(model, tools)

    prompt = (
        "Search Neolit World Agent University courses with world_search, "
        "inspect 'zero-auth-remote-mcp-servers' with world_inspect_course, "
        "and print a 3-row Markdown table of key architectural takeaways with "
        "canonical https://neolit.ai/world URLs."
    )
    response = await agent.ainvoke({"messages": [{"role": "user", "content": prompt}]})
    print(response["messages"][-1].content)


if __name__ == "__main__":
    asyncio.run(main())
