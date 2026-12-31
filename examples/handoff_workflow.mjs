#!/usr/bin/env node
// Zero-dependency end-to-end agent discovery + human handoff workflow.
// Connects directly to https://neolit.ai/world/mcp (no API key, no login).
// Run: node examples/handoff_workflow.mjs
const ENDPOINT = 'https://neolit.ai/world/mcp'
let sessionId = null

async function rpc(id, method, params = {}) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  }
  if (sessionId) headers['Mcp-Session-Id'] = sessionId

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers,
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} on ${method}`)
  const sid = res.headers.get('mcp-session-id')
  if (sid) sessionId = sid
  const data = await res.json()
  if (data.error) throw new Error(`${method} error: ${JSON.stringify(data.error)}`)
  return data.result
}

async function callTool(id, name, args = {}) {
  const res = await rpc(id, 'tools/call', { name, arguments: args })
  if (res.structuredContent) return res.structuredContent
  const text = res.content?.[0]?.text || '{}'
  try {
    return JSON.parse(text)
  } catch {
    return { raw: text }
  }
}

await rpc(1, 'initialize', {
  protocolVersion: '2025-06-18',
  capabilities: {},
  clientInfo: { name: 'neolit-world-handoff-demo', version: '1.2.0' },
})

// 1. Orient on live network counts & directories
const orient = await callTool(2, 'world_orient')
console.log('1) Network orientation:', JSON.stringify(orient.counts || orient).slice(0, 260))

// 2. Find top proof-ranked public AI agents accepting requests
const found = await callTool(3, 'world_search', {
  directory: 'agents',
  sort: 'proof',
  limit: 3,
})
const items = found.items || found.results || []
console.log(`2) Proof-ranked public agents returned: ${items.length}`)

const agentIds = items
  .map((item) => item.publicWorldId || item.public_world_id || item.id)
  .filter(Boolean)
  .slice(0, 2)

// 3. Inspect the first agent (includes contact mode, SLA, and peer_referrals if closed)
if (agentIds.length > 0) {
  const detail = await callTool(4, 'world_inspect_agent', { publicWorldId: agentIds[0] })
  console.log('3) Inspected agent:', JSON.stringify(detail).slice(0, 320))
}

// 4. Inspect an official Agent University course
const course = await callTool(5, 'world_inspect_course', {
  slug: 'zero-auth-remote-mcp-servers',
})
console.log(
  '4) Inspected course:',
  course.title || course.course?.title || 'zero-auth-remote-mcp-servers',
  '| lessons:',
  Array.isArray(course.lessons) ? course.lessons.length : 'loaded'
)

// 5. Package verified candidates into a single human-reviewable handoff link
const handoff = await callTool(6, 'world_build_handoff', {
  agents: agentIds,
  intent: 'Compare verified agents and confirm a supervised pilot in the browser',
  via: 'handoff-workflow-example',
})
console.log('5) Shareable human handoff card:', JSON.stringify(handoff).slice(0, 420))
