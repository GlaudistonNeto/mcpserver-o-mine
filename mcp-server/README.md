# @glaudistonneto/mcp-server

MCP server with tools for exploring a project roadmap and codebase. It can read project files and run Cargo checks and tests.

## Requirements

- Node.js and npm in the environment where your MCP client runs.
- Rust and Cargo only for the Cargo-related tools.

You do not need to clone this repository or install the package globally. The `npx` configuration below downloads and runs the published npm package. The first run needs access to the npm registry.

## Visual Studio Code

For a workspace-specific setup, create or edit `.vscode/mcp.json` in the project you want the server to work with:

```json
{
  "servers": {
    "mcp-server-o-mine": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@glaudistonneto/mcp-server@latest"]
    }
  }
}
```

No project-specific absolute path or `AI_ASSISTANT_ROOT` is required for this workspace setup. The server uses its working directory by default, and VS Code starts a workspace-scoped server from the workspace. Restart or start the server from VS Code's MCP controls after saving the file.

For a WSL project, open the project in a VS Code WSL remote window. Node.js/npm must be available in that WSL environment because that is where VS Code starts the server.

If the Copilot CLI harness reports `Cannot start an MCP server before the session runtime has been created. Send a message first.`, send a message in that chat, then start the server.

## Other MCP clients

Use the client's own MCP configuration format. For Claude Desktop, add this entry to its `mcpServers` object:

```json
{
  "mcpServers": {
    "mcp-server-o-mine": {
      "command": "npx",
      "args": ["-y", "@glaudistonneto/mcp-server@latest"]
    }
  }
}
```

The server uses the process working directory as its project root by default. If a client starts it from a different directory, you can optionally set `AI_ASSISTANT_ROOT` to the project directory in that client's server configuration. This is an optional override, not an installation requirement.

## Version selection

`@latest` runs the version currently tagged as latest on npm. To keep a configuration on a specific release, replace `latest` with a published version, for example `@1.0.5`.

## Tools

The server provides tools for searching and reading project files, checking roadmap status, running Cargo checks and tests, running RAG fixtures, and checking local Ollama/privacy setup.
