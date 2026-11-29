#!/usr/bin/env node
const { McpServerInstance } = require("../dist/mcp/server.js");

new McpServerInstance().run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
