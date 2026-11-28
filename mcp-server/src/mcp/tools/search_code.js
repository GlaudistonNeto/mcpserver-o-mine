"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchCodeTool = void 0;
const child_process_1 = require("child_process");
const util_1 = require("util");
const command_allowlist_js_1 = require("../../infrastructure/command_allowlist.js");
const config_js_1 = require("../../config.js");
const path_1 = __importDefault(require("path"));
const execFilePromise = (0, util_1.promisify)(child_process_1.execFile);
/**
 * Tool to search for code in the repository.
 * This should be used to find functions, modules, and calls.
 */
exports.searchCodeTool = {
    name: "search_code",
    description: "Search for code in the Rust project repository. Returns relevant files and code snippets.",
    inputSchema: {
        type: "object",
        properties: {
            query: {
                type: "string",
                description: "The search query (e.g., a function name, a keyword).",
            },
            path: {
                type: "string",
                description: "The directory to search within (relative to the Rust project root).",
                default: ".",
            },
        },
        required: ["query"],
    },
    handler: async (args) => {
        const query = args.query;
        const searchPath = args.path || ".";
        if (!(0, command_allowlist_js_1.isCommandAllowed)("grep")) {
            return {
                error: "Command 'grep' is not allowed.",
            };
        }
        // Construct the target directory
        const targetDir = path_1.default.resolve(config_js_1.CONFIG.PROJECT_ROOT, searchPath);
        try {
            // Use execFile to avoid shell interpolation for the query.
            // We use --exclude-dir to ignore metadata and build folders.
            const { stdout } = await execFilePromise("grep", [
                "-r",
                "--exclude-dir=.git",
                "--exclude-dir=node_modules",
                "--exclude-dir=target",
                "--exclude-dir=dist",
                "--exclude-dir=.venv",
                "--exclude-dir=__pycache__",
                "--exclude-dir=.idea",
                "--exclude-dir=.vscode",
                "--exclude-dir=build",
                "--exclude-dir=coverage",
                query,
                targetDir
            ]);
            return {
                content: stdout.split("\n").map((line) => {
                    const parts = line.split(":");
                    if (parts.length >= 2) {
                        return {
                            file: path_1.default.relative(config_js_1.CONFIG.PROJECT_ROOT, parts[0]),
                            content: parts.slice(1).join(":").trim(),
                        };
                    }
                    return { file: "unknown", content: line };
                }),
            };
        }
        catch (error) {
            // grep returns exit code 1 if no matches are found
            return {
                content: [],
            };
        }
    },
};
//# sourceMappingURL=search_code.js.map