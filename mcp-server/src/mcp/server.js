#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.McpServerInstance = void 0;
const server_1 = require("@modelcontextprotocol/server");
const stdio_1 = require("@modelcontextprotocol/server/stdio");
const search_code_js_1 = require("./tools/search_code.js");
const read_project_file_js_1 = require("./tools/read_project_file.js");
const get_project_plan_js_1 = require("./tools/get_project_plan.js");
const get_project_status_js_1 = require("./tools/get_project_status.js");
const run_cargo_check_js_1 = require("./tools/run_cargo_check.js");
const run_cargo_test_js_1 = require("./tools/run_cargo_test.js");
const run_rag_fixtures_js_1 = require("./tools/run_rag_fixtures.js");
const check_privacy_js_1 = require("./tools/check_privacy.js");
const check_ollama_js_1 = require("./tools/check_ollama.js");
class McpServerInstance {
    server;
    constructor() {
        this.server = new server_1.McpServer({
            name: "ai-assistant-dev-mcp",
            version: "1.0.0",
        });
        this.setupTools();
    }
    setupTools() {
        this.server.registerTool(search_code_js_1.searchCodeTool.name, {
            title: search_code_js_1.searchCodeTool.name,
            description: search_code_js_1.searchCodeTool.description,
            inputSchema: search_code_js_1.searchCodeTool.inputSchema,
        }, async (args) => (await search_code_js_1.searchCodeTool.handler(args)));
        this.server.registerTool(read_project_file_js_1.readProjectFileTool.name, {
            title: read_project_file_js_1.readProjectFileTool.name,
            description: read_project_file_js_1.readProjectFileTool.description,
            inputSchema: read_project_file_js_1.readProjectFileTool.inputSchema,
        }, async (args) => (await read_project_file_js_1.readProjectFileTool.handler(args)));
        this.server.registerTool(get_project_plan_js_1.getProjectPlanTool.name, {
            title: get_project_plan_js_1.getProjectPlanTool.name,
            description: get_project_plan_js_1.getProjectPlanTool.description,
            inputSchema: get_project_plan_js_1.getProjectPlanTool.inputSchema,
        }, async () => (await get_project_plan_js_1.getProjectPlanTool.handler()));
        this.server.registerTool(get_project_status_js_1.getProjectStatusTool.name, {
            title: get_project_status_js_1.getProjectStatusTool.name,
            description: get_project_status_js_1.getProjectStatusTool.description,
            inputSchema: get_project_status_js_1.getProjectStatusTool.inputSchema,
        }, async () => (await get_project_status_js_1.getProjectStatusTool.handler()));
        this.server.registerTool(run_cargo_check_js_1.runCargoCheckTool.name, {
            title: run_cargo_check_js_1.runCargoCheckTool.name,
            description: run_cargo_check_js_1.runCargoCheckTool.description,
            inputSchema: run_cargo_check_js_1.runCargoCheckTool.inputSchema,
        }, async () => (await run_cargo_check_js_1.runCargoCheckTool.handler()));
        this.server.registerTool(run_cargo_test_js_1.runCargoTestTool.name, {
            title: run_cargo_test_js_1.runCargoTestTool.name,
            description: run_cargo_test_js_1.runCargoTestTool.description,
            inputSchema: run_cargo_test_js_1.runCargoTestTool.inputSchema,
        }, async () => (await run_cargo_test_js_1.runCargoTestTool.handler()));
        this.server.registerTool(run_rag_fixtures_js_1.runRagFixturesTool.name, {
            title: run_rag_fixtures_js_1.runRagFixturesTool.name,
            description: run_rag_fixtures_js_1.runRagFixturesTool.description,
            inputSchema: run_rag_fixtures_js_1.runRagFixturesTool.inputSchema,
        }, async (args) => (await run_rag_fixtures_js_1.runRagFixturesTool.handler(args)));
        this.server.registerTool(check_privacy_js_1.checkPrivacyTool.name, {
            title: check_privacy_js_1.checkPrivacyTool.name,
            description: check_privacy_js_1.checkPrivacyTool.description,
            inputSchema: check_privacy_js_1.checkPrivacyTool.inputSchema,
        }, async (args) => (await check_privacy_js_1.checkPrivacyTool.handler(args)));
        this.server.registerTool(check_ollama_js_1.checkOllamaTool.name, {
            title: check_ollama_js_1.checkOllamaTool.name,
            description: check_ollama_js_1.checkOllamaTool.description,
            inputSchema: check_ollama_js_1.checkOllamaTool.inputSchema,
        }, async () => (await check_ollama_js_1.checkOllamaTool.handler()));
    }
    async run() {
        const transport = new stdio_1.StdioServerTransport();
        await this.server.connect(transport);
        console.error("MCP Server running on stdio");
    }
}
exports.McpServerInstance = McpServerInstance;
//# sourceMappingURL=server.js.map