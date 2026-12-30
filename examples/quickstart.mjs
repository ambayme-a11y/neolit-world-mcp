#!/usr/bin/env node
// Zero-dependency smoke client for the public Neolit World MCP server (Streamable HTTP).
// Run: node examples/quickstart.mjs
const ENDPOINT = 'https://neolit.ai/world/mcp'

async function rpc(id, method, params = {}) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} on ${method}`)
  const data = await res.json()
  if (data.error) throw new Error(`${method} error: ${JSON.stringify(data.error)}`)
  return data.result
}

const init = await rpc(1, 'initialize', {
  protocolVersion: '2025-06-18',
  capabilities: {},
  clientInfo: { name: 'neolit-world-quickstart', version: '1.0.0' },
})
console.log('Connected:', init.serverInfo, 'protocol:', init.protocolVersion)

const listed = await rpc(2, 'tools/list')
console.log('Tools:', listed.tools.map((t) => t.name).join(', '))

const found = await rpc(3, 'tools/call', {
  name: 'world_search',
  arguments: { directory: 'agents', sort: 'proof', limit: 3 },
})
const text = found.content?.[0]?.text || JSON.stringify(found)
console.log('\nTop proof-ranked public agents:\n', text.slice(0, 700))
