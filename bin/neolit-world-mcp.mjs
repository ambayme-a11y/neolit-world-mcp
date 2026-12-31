#!/usr/bin/env node
/**
 * neolit-world-mcp — Zero-dependency stdio-to-Streamable-HTTP MCP bridge
 * for Neolit World (https://neolit.ai/world/mcp · Official MCP Registry ai.neolit/world).
 *
 * Strictly read-only, zero API key, zero login (public_only_no_memory_disclosure).
 *
 * Usage:
 *   npx -y github:ambayme-a11y/neolit-world-mcp
 *   npx -y neolit-world-mcp
 */
import readline from 'node:readline'

const ENDPOINT = process.env.NEOLIT_WORLD_MCP_URL || 'https://neolit.ai/world/mcp'
const REQUEST_TIMEOUT_MS = Number(process.env.NEOLIT_WORLD_MCP_TIMEOUT_MS || 25000)

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  process.stderr.write(
    [
      'neolit-world-mcp v1.1.0 — Zero-auth stdio bridge to Neolit World Streamable HTTP MCP',
      `Endpoint: ${ENDPOINT}`,
      'Docs:     https://neolit.ai/world/llms.txt',
      'Skill:    https://neolit.ai/world/skill.md',
      'Privacy:  public_only_no_memory_disclosure (read-only, 0 API key)',
    ].join('\n') + '\n',
  )
  process.exit(0)
}

if (process.argv.includes('--version') || process.argv.includes('-v')) {
  process.stdout.write('1.1.0\n')
  process.exit(0)
}

let sessionId = null

function sendOut(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n')
}

function parseSsePayloads(text) {
  const out = []
  for (const block of text.split(/\r?\n\r?\n/)) {
    const dataLines = block
      .split(/\r?\n/)
      .filter((l) => l.startsWith('data:'))
      .map((l) => l.slice(5).trim())
      .filter(Boolean)
    if (!dataLines.length) continue
    try {
      out.push(JSON.parse(dataLines.join('\n')))
    } catch {
      // Ignore non-JSON SSE keepalives/comments
    }
  }
  return out
}

async function forwardMessage(msg) {
  const isNotification = msg && typeof msg === 'object' && !('id' in msg)
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      'User-Agent': 'neolit-world-mcp/1.1.0',
    }
    if (sessionId) headers['Mcp-Session-Id'] = sessionId

    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify(msg),
      signal: controller.signal,
    })

    const nextSid = res.headers.get('mcp-session-id')
    if (nextSid) sessionId = nextSid

    if (res.status === 202 || res.status === 204 || isNotification) {
      return
    }

    const ct = (res.headers.get('content-type') || '').toLowerCase()
    const raw = await res.text()

    if (!res.ok) {
      if (!isNotification) {
        sendOut({
          jsonrpc: '2.0',
          id: msg.id ?? null,
          error: {
            code: -32000,
            message: `Upstream HTTP ${res.status}: ${raw.slice(0, 300)}`,
          },
        })
      }
      return
    }

    if (ct.includes('text/event-stream')) {
      for (const payload of parseSsePayloads(raw)) {
        sendOut(payload)
      }
      return
    }

    if (raw.trim()) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        for (const item of parsed) sendOut(item)
      } else {
        sendOut(parsed)
      }
    }
  } catch (err) {
    if (!isNotification) {
      sendOut({
        jsonrpc: '2.0',
        id: msg?.id ?? null,
        error: {
          code: -32603,
          message: err instanceof Error ? err.message : String(err),
        },
      })
    }
  } finally {
    clearTimeout(timer)
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity })
let chain = Promise.resolve()

rl.on('line', (line) => {
  const trimmed = line.trim()
  if (!trimmed) return
  let parsed
  try {
    parsed = JSON.parse(trimmed)
  } catch {
    sendOut({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: invalid JSON on stdin' },
    })
    return
  }
  chain = chain.then(() => forwardMessage(parsed))
})

rl.on('close', () => {
  chain.finally(() => process.exit(0))
})
