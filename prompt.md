## 1. AI-Assistant Application

The existing project is a local application written in Rust. It is designed to search a user’s files and folders by name and metadata, with content search planned through RAG (Retrieval-Augmented Generation) and Ollama.

**Current codebase:**

- `src/main.rs`: initializes the application and runs the demonstration flow.
- `src/config.rs` and `src/models.rs`: load configuration and define data structures such as `AppConfig` and `SearchResult`.
- `src/search.rs`: implements the current filename search.
- `src/ollama.rs`: checks the connection to Ollama.
- `tests/integration_tests.rs`: contains initial tests for search and connectivity.

**Product roadmap:**

The `prompt.md` file outlines the planned stages: folder selection, local indexing, text extraction and chunking, generating embeddings with Ollama, lexical and semantic retrieval, incremental updates, verifiable sources, error handling, privacy, and validation with synthetic data.

## 2. AI-Assistant Dev MCP

The AI-Assistant Dev MCP is a separate server implemented in TypeScript. It assists with developing the Rust AI-Assistant by using its roadmap and source code as context, locating relevant implementations, and running controlled development checks.

The MCP server is a development tool. It is not part of the application’s runtime and must not access personal documents indexed by the application.

**Proposed TypeScript structure:**

- `src/domain/`: development workflow concepts, such as roadmap stages and verification results.
- `src/application/`: services for reading the roadmap, analyzing repository evidence, and coordinating checks.
- `src/infrastructure/`: restricted project-file access and controlled execution of permitted commands.
- `src/mcp/server.ts`: initializes and configures the MCP server.
- `src/mcp/tools/`: TypeScript implementations of tools callable by the model.
- `src/mcp/resources/`: queryable project roadmap, architecture, and status.
- `src/mcp/prompts/`: reusable guidance for planning a step, investigating an issue, or reviewing a change.
- `tests/`: tests for the TypeScript MCP server and its tools, using temporary repositories and synthetic data.

The TypeScript MCP should have its own `package.json` and `tsconfig.json`, separate from the Rust application’s `Cargo.toml`.

**Initial MCP tools:**

- `get_project_plan`: reads the stages and requirements defined in `prompt.md`.
- `get_project_status`: compares the plan with evidence in the codebase and reports what appears incomplete or cannot be confirmed.
- `search_code` and `read_project_file`: find code and return relevant excerpts with file paths and line numbers.
- `run_cargo_check` and `run_cargo_test`: run the Rust application’s checks from the AI-Assistant repository.
- `run_mcp_typecheck` and `run_mcp_tests`: type-check and test the TypeScript MCP server.
- `check_ollama`: checks whether the local Ollama service is available for development tasks.
- `run_rag_fixtures`: evaluates retrieval and citations with synthetic documents, without accessing personal folders.

The MCP may execute Rust project checks because it supports a Rust application. Those checks must run through a fixed command allowlist, with the working directory restricted to the AI-Assistant repository. The MCP’s own type checking and tests use the TypeScript project’s configured scripts.

**Resources and prompts:**

Resources can expose the project roadmap, module map, and privacy requirements. Prompts can guide the model in planning the next step, investigating a failure, or checking whether a change aligns with the project plan.

## Development workflow

1. Read the project plan and identify the current development stage.
2. Locate the relevant modules and requirements.
3. Make the requested change in the Rust AI-Assistant application or the TypeScript MCP server, as appropriate.
4. Run the relevant Rust checks or TypeScript checks through the MCP’s controlled tools.
5. Validate RAG and interface work with synthetic data and available development tools.
6. Report results, limitations, and supporting evidence without transmitting user data to remote services.

The MCP must restrict file access to the project repository, canonicalize and validate requested paths, and use an allowlist for commands. It must not read or log personal document content, names, paths, or queries.