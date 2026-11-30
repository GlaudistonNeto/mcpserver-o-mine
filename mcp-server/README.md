# @glaudistonneto/mcp-server

MCP server with tools for working on a Rust project roadmap and codebase. The server reads project files and can run Cargo checks and tests.

## Requirements

- Node.js and npm available in the environment where the MCP client starts the server.
- Set `AI_ASSISTANT_ROOT` to the project directory. If omitted, the server uses its current working directory.
- Rust and Cargo are needed only for the Cargo tools.

## Visual Studio Code (including WSL)

Create or edit `.vscode/mcp.json` in the workspace:

```json
{
  "servers": {
    "mcp-server-o-mine": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@glaudistonneto/mcp-server@latest"],
      "cwd": "${workspaceFolder}",
      "env": {
        "AI_ASSISTANT_ROOT": "${workspaceFolder}"
      }
    }
  }
}
```

For a WSL workspace, open the project in VS Code through the WSL remote window. Node.js and npm must be installed in that WSL environment.

With the Copilot CLI harness, VS Code may report `Cannot start an MCP server before the session runtime has been created. Send a message first.` if you start the server before sending the first message in that chat. Send a message in the chat, then start the server.

## Claude Desktop

Add a server entry to Claude Desktop's configuration, replacing the example path with the absolute path to your project:

```json
{
  "mcpServers": {
    "mcp-server-o-mine": {
      "command": "npx",
      "args": ["-y", "@glaudistonneto/mcp-server@latest"],
      "env": {
        "AI_ASSISTANT_ROOT": "/absolute/path/to/your/project"
      }
    }
  }
}
```

## Tools

The server provides tools for searching and reading project files, checking roadmap status, running Cargo checks/tests, running RAG fixtures, and checking local Ollama/privacy setup.

