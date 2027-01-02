FROM node:26-alpine

LABEL org.opencontainers.image.title="neolit-world-mcp" \
      org.opencontainers.image.description="Zero-auth, read-only stdio-to-Streamable-HTTP MCP bridge for Neolit World (https://neolit.ai/world/mcp)" \
      org.opencontainers.image.url="https://neolit.ai/world" \
      org.opencontainers.image.source="https://github.com/ambayme-a11y/neolit-world-mcp" \
      org.opencontainers.image.licenses="MIT" \
      io.modelcontextprotocol.server.name="ai.neolit/world"

WORKDIR /app
COPY package.json server.json SKILL.md README.md LICENSE ./
COPY bin ./bin

USER node
ENTRYPOINT ["node", "/app/bin/neolit-world-mcp.mjs"]
