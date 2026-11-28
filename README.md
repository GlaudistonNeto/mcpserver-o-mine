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

To use this server with an MCP client (like Claude Desktop), add the following configuration:

```json
{
  "mcpServers": {
    "project-manager": {
      "command": "node",
      "args": ["/home/spike/mcpserver-o-mine/mcp-server/dist/mcp/server.js"]
    }
  }
}

```

*Note: Ensure you have built the project first using `cd mcp-server` trhen `npm run build`.*