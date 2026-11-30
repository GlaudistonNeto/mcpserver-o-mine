# MCP Server - Project Manager

This MCP server provides a suite of tools designed to help you manage, analyze, and track progress on your project's roadmap. It integrates directly with your project files to provide real-time status updates and codebase analysis.

## Key Capabilities

### 1. Project Planning & Status
*   **`get_project_plan`**: Reads the project plan from `prompt.md` and reports the current roadmap status.
*   **`get_project_status`**: Automatically compares the roadmap stages defined in `prompt.md` with your actual codebase to identify incomplete tasks.
*   **Roadmap Analysis**: Leverages a specialized analyzer to evaluate project milestones and progress.

### 2. Codebase Operations
*   **`search_code`**: Search for specific strings or patterns across your project's source files.
*   **`read_project_file`**: Read the content of specific project files directly via the server.
*   **Cargo Integration**: Trigger `cargo check` and `cargo test` (for Rust projects) directly through the MCP interface.

### 3. Infrastructure & RAG
*   **`run_rag_fixtures`**: Run pre-defined fixtures to test Retrieval-Augmented Generation (RAG) workflows.
*   **`check_ollama`**: Verify the status and availability of your local Ollama instance.
*   **`check_privacy`**: Perform essential privacy and security checks on project data.

## Installation

To install the MCP server globally, use the following command:

```bash
npm install -g @glaudistonneto/mcp-server
```

## Updating

To ensure you always have the latest version, you can update it using:

```bash
npm install -g @glaudistonneto/mcp-server@latest
```


## Setup & Connection

### Visual Studio Code (including WSL)

Add this to `.vscode/mcp.json` in the workspace opened by VS Code:

```json
{
  "servers": {
    "project-manager": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@glaudistonneto/mcp-server@latest"]
    }
  }
}
```

In VS Code, use the MCP server controls for the active chat harness. If the active Copilot CLI chat has not received a message yet, send a message in that chat first so VS Code creates its session runtime; then start the MCP server. Otherwise VS Code may report: "Cannot start an MCP server before the session runtime has been created. Send a message first."

### Claude Desktop

Claude Desktop uses a different configuration format. Add this to its configuration file:

```json
{
  "mcpServers": {
    "project-manager": {
      "command": "npx",
      "args": ["-y", "@glaudistonneto/mcp-server@latest"]
    }
  }
}
```

Do not copy the Claude Desktop `mcpServers` example into VS Code's `.vscode/mcp.json`. VS Code uses the top-level `servers` object and requires `type: "stdio"`.

Do not launch `dist/mcp/server.js` directly. It exports the server class but does not start it. The npm package's `mcp-server` executable starts the server; `npx` invokes that executable.

