You must create an MCP server.

The MCP server should perform the following tasks:

- **Consult the project plan and status:** display the current stage and identify which requirements lack an evident implementation within the repository.
- **Explore the codebase with references:** search for functions, modules, and calls, returning the relevant files and code snippets.
- **Verify Rust changes:** provide controlled commands—such as `cargo check` and `cargo test`—to be executed within the repository.
- **Support RAG-related work:** prepare scenarios using synthetic documents to evaluate retrieved snippets, citations, and potential failures from Ollama.
- **Review privacy requirements:** check for any instances of remote data transmission or logs that might contain names, file paths, queries, or content.

Based on the repository structure, there are two primary development paths:

## 1. AI-Assistant Application

The existing project is a local application written in Rust designed to search through a user’s files and folders based on names, metadata, and—per the roadmap—content, utilizing RAG (Retrieval-Augmented Generation) and Ollama.

**Current Codebase:**

- `src/main.rs`: Initializes the application and executes the demonstration flow.
- `src/config.rs` and `src/models.rs`: Handle configuration loading and define data structures such as `AppConfig` and `SearchResult`.
- `src/search.rs`: Contains the current implementation for searching by filename.
- `src/ollama.rs`: Verifies the connection to Ollama.
- `tests/integration_tests.rs`: Contains initial tests for search functionality and connectivity.

**Product Roadmap:**

The `prompt.md` file outlines the planned development stages: folder selection, local indexing, text extraction and chunking, generating embeddings via Ollama, lexical and semantic retrieval, incremental updates, verifiable sources, error handling, privacy, and validation using synthetic data.

## 2. AI-Assistant Dev MCP

This would be a separate MCP (Model Context Protocol) server designed to assist during the development of the AI-Assistant itself. It would leverage the project’s roadmap and codebase as context to guide tasks, locate specific implementations, and perform controlled checks. It would not be part of the application’s runtime, nor would it have access to the personal documents indexed by the user.

**Proposed Structure:**

- `src/domain/`: Core concepts of the development workflow, such as roadmap stages and the results of verification checks.
- `src/application/`: Services for querying the roadmap, analyzing the state of the repository, and coordinating checks.
- `src/infrastructure/`: Handles restricted read access to project files and the execution of permitted commands.
- `src/mcp/server.rs`: Initialization of the MCP server. - `src/mcp/tools/`: tools that can be executed by the model.
- `src/mcp/resources/`: project plan, architecture, and state in a queryable format.
- `src/mcp/prompts/`: instructions for planning a step, investigating an issue, or reviewing a change.
- `tests/`: tests for the tools, using temporary repositories and synthetic data.

**Initial tools:**

- `get_project_plan`: queries the steps and requirements defined in `prompt.md`.
- `get_project_status`: compares the plan against evidence found in the code, identifying what remains unimplemented or cannot be confirmed.
- `search_code` and `read_project_file`: locate code and display snippets, including file paths and line numbers.
- `run_cargo_check` and `run_cargo_test`: execute Rust checks permitted within the repository.
- `check_ollama`: verifies the local availability of Ollama for development tasks.
- `run_rag_fixtures`: evaluates retrieval and citations using synthetic documents, without accessing personal folders.

**Resources and prompts:**

Resources can expose the project roadmap, module map, and privacy requirements. Prompts can guide the model in planning the next step, investigating a failure, or verifying that a change aligns with the project plan.

## Development workflow

1. Consult the project plan and identify the current step.
2. Locate the modules and requirements relevant to the task.
3. Implement the change within the AI-Assistant.
4. Run the appropriate checks using controlled MCP tools.
5. For RAG and interface components, validate using synthetic data and available development tools.
6. Report results, limitations, and evidence—without transmitting user data to remote services. The MCP must maintain restricted access to the repository, use an allowlist of commands, and must not log the content, names, paths, or queries of personal documents.