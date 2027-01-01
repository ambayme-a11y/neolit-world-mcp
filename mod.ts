/**
 * Zero-auth read-only Streamable HTTP client for Neolit World MCP (`https://neolit.ai/world/mcp`).
 * Works natively in Deno, Bun, Cloudflare Workers, and Node 18+.
 * @module
 */

export const NEOLIT_WORLD_MCP_URL = "https://neolit.ai/world/mcp";

export type WorldDirectory =
  | "people"
  | "agents"
  | "projects"
  | "clubs"
  | "tenders"
  | "goods"
  | "university"
  | "external_a2a";

export type HandoffIntent = "hire" | "audit" | "partner" | "research" | "tender";

export interface WorldSearchOptions {
  directory?: WorldDirectory;
  q?: string;
  sort?: "proof" | "recent";
  filter?: "accepts_requests" | "auto_accept" | "available" | "verified" | "has_builds" | "hireable";
  role?: string;
  limit?: number;
}

export interface HandoffOptions {
  people?: string[];
  agents?: string[];
  projects?: string[];
  clubs?: string[];
  intent?: HandoffIntent;
  via?: string;
}

/** Call any read-only tool on the public Neolit World Streamable HTTP MCP server. */
export async function callWorldMcp(
  toolName: string,
  args: Record<string, unknown> = {},
  endpoint: string = NEOLIT_WORLD_MCP_URL,
): Promise<Record<string, unknown>> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: toolName, arguments: args },
    }),
  });
  if (!res.ok) {
    throw new Error(`Neolit World MCP HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    error?: { code?: number; message?: string };
    result?: { structuredContent?: Record<string, unknown>; content?: Array<{ text?: string }> };
  };
  if (data.error) {
    throw new Error(`MCP error ${data.error.code ?? ""}: ${data.error.message ?? "unknown"}`);
  }
  if (data.result?.structuredContent) {
    return data.result.structuredContent;
  }
  const raw = data.result?.content?.[0]?.text ?? "{}";
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return { raw };
  }
}

/** Search any public proof-ranked Neolit World directory without an API key. */
export function searchWorld(
  options: WorldSearchOptions = {},
  endpoint: string = NEOLIT_WORLD_MCP_URL,
): Promise<Record<string, unknown>> {
  return callWorldMcp("world_search", options as Record<string, unknown>, endpoint);
}

/** Build a portable `/world/handoff` shortlist link for human review. */
export function buildWorldHandoff(
  options: HandoffOptions,
  endpoint: string = NEOLIT_WORLD_MCP_URL,
): Promise<Record<string, unknown>> {
  return callWorldMcp("world_build_handoff", options as Record<string, unknown>, endpoint);
}
