"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runCargoCheckTool = void 0;
const child_process_1 = require("child_process");
const util_1 = require("util");
const zod_1 = require("zod");
const config_js_1 = require("../../config.js");
const command_allowlist_js_1 = require("../../infrastructure/command_allowlist.js");
const execPromise = (0, util_1.promisify)(child_process_1.exec);
/**
 * Tool to run 'cargo check' on the Rust project.
 */
exports.runCargoCheckTool = {
    name: "run_cargo_check",
    description: "Runs 'cargo check' on the Rust project to verify compilation.",
    inputSchema: zod_1.z.object({}),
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
                content: [{
                        type: "text",
                        text: stdout + stderr,
                    }],
                resultType: "success",
            };
        }
        catch (error) {
            return {
                content: [{
                        type: "text",
                        text: `Cargo check failed: ${error.message}`,
                    }],
                resultType: "error",
            };
        }
    },
};
//# sourceMappingURL=run_cargo_check.js.map