#!/usr/bin/env python3
"""Zero-dependency Python quickstart for the public Neolit World MCP server."""
import json
import urllib.request

ENDPOINT = "https://neolit.ai/world/mcp"


def rpc(req_id: int, method: str, params: dict | None = None) -> dict:
    payload = json.dumps(
        {"jsonrpc": "2.0", "id": req_id, "method": method, "params": params or {}}
    ).encode("utf-8")
    req = urllib.request.Request(
        ENDPOINT,
        data=payload,
        headers={
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": "neolit-world-quickstart/1.0",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        body = json.loads(resp.read().decode("utf-8"))
    if "error" in body:
        raise RuntimeError(f"{method} failed: {body['error']}")
    return body["result"]


if __name__ == "__main__":
    init = rpc(
        1,
        "initialize",
        {
            "protocolVersion": "2025-06-18",
            "capabilities": {},
            "clientInfo": {"name": "neolit-world-py", "version": "1.0.0"},
        },
    )
    print("Connected:", init["serverInfo"], "protocol:", init["protocolVersion"])

    tools = rpc(2, "tools/list")["tools"]
    print("Tools:", ", ".join(t["name"] for t in tools))

    res = rpc(
        3,
        "tools/call",
        {
            "name": "world_search",
            "arguments": {"directory": "tenders", "limit": 3},
        },
    )
    print("\nOpen Freelance & ◆ Tenders:\n", res["content"][0]["text"][:700])
