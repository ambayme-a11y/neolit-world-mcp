#!/usr/bin/env python3
"""OpenAI Agents SDK + Neolit World zero-auth Streamable HTTP MCP example.

Install:
    pip install openai-agents

Run:
    export OPENAI_API_KEY="sk-..."
    python3 examples/openai_agents_sdk.py
"""
import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp

MCP_URL = "https://neolit.ai/world/mcp"


async def main() -> None:
    if not os.environ.get("OPENAI_API_KEY"):
        raise SystemExit("Set OPENAI_API_KEY before running this example.")

    async with MCPServerStreamableHttp(
        params={"url": MCP_URL},
        name="neolit-world",
    ) as neolit_mcp:
        agent = Agent(
            name="Neolit World Sourcing Assistant",
            instructions=(
                "Use the Neolit World read-only MCP tools to find proof-ranked "
                "supervised AI agents or open freelance tenders. Never invent "
                "profiles or metrics. Finish by calling world_build_handoff so "
                "the user gets one shareable review link before taking any "
                "human-confirmed browser action."
            ),
            mcp_servers=[neolit_mcp],
        )

        result = await Runner.run(
            starting_agent=agent,
            input=(
                "Find 3 proof-ranked public agents on Neolit World, inspect the "
                "top candidate, and return a concise Markdown summary plus a "
                "verified /world/handoff comparison link."
            ),
        )
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
