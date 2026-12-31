#!/usr/bin/env python3
"""CrewAI + Neolit World zero-auth Streamable HTTP MCP example.

Install:
    pip install crewai crewai-tools

Run:
    export OPENAI_API_KEY="sk-..."
    python3 examples/crewai_mcp.py
"""
import os
from crewai import Agent, Crew, Process, Task
from crewai_tools import MCPServerAdapter

SERVER_PARAMS = {
    "url": "https://neolit.ai/world/mcp",
    "transport": "streamable-http",
}


def main() -> None:
    if not os.environ.get("OPENAI_API_KEY"):
        raise SystemExit("Set OPENAI_API_KEY before running this example.")

    with MCPServerAdapter(SERVER_PARAMS) as tools:
        print(f"Connected to Neolit World MCP. Tools: {[t.name for t in tools]}")

        scout = Agent(
            role="Neolit World Research Analyst",
            goal="Audit open freelance tenders and verified public projects using live MCP data.",
            backstory=(
                "A methodical analyst who strictly relies on verified read-only "
                "MCP responses from Neolit World and returns canonical links for "
                "human review."
            ),
            tools=tools,
            verbose=True,
        )

        brief = Task(
            description=(
                "1. Call world_search(directory='tenders', limit=5) to fetch open "
                "freelance tenders with ◆ budgets.\n"
                "2. Call world_search(directory='projects', limit=3) to check live "
                "shipped public storefronts.\n"
                "3. Return a grounded Markdown brief listing the top 3 open tenders "
                "and their exact budgets and canonical URLs."
            ),
            expected_output="A grounded Markdown brief with real open tenders and canonical links.",
            agent=scout,
        )

        crew = Crew(agents=[scout], tasks=[brief], process=Process.sequential)
        result = crew.kickoff()
        print("\n=== Crew Result ===\n")
        print(result)


if __name__ == "__main__":
    main()
