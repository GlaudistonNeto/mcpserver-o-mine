#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";
import { searchCodeTool } from "./tools/search_code.js";
import { readProjectFileTool } from "./tools/read_project_file.js";
import { getProjectPlanTool } from "./tools/get_project_plan.js";
import { getProjectStatusTool } from "./tools/get_project_status.js";
import { runCargoCheckTool } from "./tools/run_cargo_check.js";
import { runCargoTestTool } from "./tools/run_cargo_test.js";
import { runRagFixturesTool } from "./tools/run_rag_fixtures.js";
import { checkPrivacyTool } from "./tools/check_privacy.js";
import { checkOllamaTool } from "./tools/check_ollama.js";

export class McpServerInstance {
  private server: McpServer;

  constructor() {
    this.server = new McpServer({
      name: "ai-assistant-dev-mcp",
      version: "1.0.0",
    });
    this.setupTools();
  }

  private setupTools() {
    this.server.registerTool(
      searchCodeTool.name,
      {
        title: searchCodeTool.name,
        description: searchCodeTool.description,
        inputSchema: searchCodeTool.inputSchema,
      } as any,
      async (args: any) => (await searchCodeTool.handler(args)) as any
    );

    this.server.registerTool(
      readProjectFileTool.name,
      {
        title: readProjectFileTool.name,
        description: readProjectFileTool.description,
        inputSchema: readProjectFileTool.inputSchema,
      } as any,
      async (args: any) => (await readProjectFileTool.handler(args)) as any
    );

    this.server.registerTool(
      getProjectPlanTool.name,
      {
        title: getProjectPlanTool.name,
        description: getProjectPlanTool.description,
        inputSchema: getProjectPlanTool.inputSchema,
      } as any,
      async () => (await getProjectPlanTool.handler()) as any
    );

    this.server.registerTool(
      getProjectStatusTool.name,
      {
        title: getProjectStatusTool.name,
        description: getProjectStatusTool.description,
        inputSchema: getProjectStatusTool.inputSchema,
      } as any,
      async () => (await getProjectStatusTool.handler()) as any
    );

    this.server.registerTool(
      runCargoCheckTool.name,
      {
        title: runCargoCheckTool.name,
        description: runCargoCheckTool.description,
        inputSchema: runCargoCheckTool.inputSchema,
      } as any,
      async () => (await runCargoCheckTool.handler()) as any
    );

    this.server.registerTool(
      runCargoTestTool.name,
      {
        title: runCargoTestTool.name,
        description: runCargoTestTool.description,
        inputSchema: runCargoTestTool.inputSchema,
      } as any,
      async () => (await runCargoTestTool.handler()) as any
    );

    this.server.registerTool(
      runRagFixturesTool.name,
      {
        title: runRagFixturesTool.name,
        description: runRagFixturesTool.description,
        inputSchema: runRagFixturesTool.inputSchema,
      } as any,
      async (args: any) => (await runRagFixturesTool.handler(args)) as any
    );

    this.server.registerTool(
      checkPrivacyTool.name,
      {
        title: checkPrivacyTool.name,
        description: checkPrivacyTool.description,
        inputSchema: checkPrivacyTool.inputSchema,
      } as any,
      async (args: any) => (await checkPrivacyTool.handler(args)) as any
    );

    this.server.registerTool(
      checkOllamaTool.name,
      {
        title: checkOllamaTool.name,
        description: checkOllamaTool.description,
        inputSchema: checkOllamaTool.inputSchema,
      } as any,
      async () => (await checkOllamaTool.handler()) as any
    );
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("MCP Server running on stdio");
  }
}
