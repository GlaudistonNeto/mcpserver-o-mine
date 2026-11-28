"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runCargoCheckTool = void 0;
const child_process_1 = require("child_process");
const util_1 = require("util");
const config_js_1 = require("../../config.js");
const command_allowlist_js_1 = require("../../infrastructure/command_allowlist.js");
const execPromise = (0, util_1.promisify)(child_process_1.exec);
/**
 * Tool to run 'cargo check' on the Rust project.
 */
exports.runCargoCheckTool = {
    name: "run_cargo_check",
    description: "Runs 'cargo check' on the Rust project to verify compilation.",
    inputSchema: {
        type: "object",
        properties: {},
    },
    handler: async () => {
        const command = "cargo check";
        if (!(0, command_allowlist_js_1.isCommandAllowed)(command)) {
            return {
                error: `Command '${command}' is not in the allowlist.`,
            };
        }
        try {
            const { stdout, stderr } = await execPromise(command, {
                cwd: config_js_1.CONFIG.PROJECT_ROOT,
            });
            return {
                content: stdout + stderr,
            };
        }
        catch (error) {
            return {
                error: `Cargo check failed: ${error.message}`,
            };
        }
    },
};
//# sourceMappingURL=run_cargo_check.js.map