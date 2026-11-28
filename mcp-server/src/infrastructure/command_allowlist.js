"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ALLOWED_COMMANDS = void 0;
exports.isCommandAllowed = isCommandAllowed;
/**
 * Defines a set of allowed commands for the MCP server to execute.
 * This prevents unauthorized commands from being run.
 */
exports.ALLOWED_COMMANDS = [
    { executable: "cargo", args: ["check"] },
    { executable: "cargo", args: ["test"] },
    { executable: "tsc", args: [] },
    { executable: "node", args: [] },
    { executable: "curl", args: [] },
    { executable: "grep", args: [] },
];
/**
 * Validates a command against the allowlist.
 * @param commandStr The command to execute (e.g., "cargo check").
 * @returns True if the command is allowed, false otherwise.
 */
function isCommandAllowed(commandStr) {
    const parts = commandStr.trim().split(/\s+/);
    const executable = parts[0];
    const args = parts.slice(1);
    return exports.ALLOWED_COMMANDS.some(allowed => {
        if (allowed.executable !== executable) {
            return false;
        }
        // If no specific args are defined for the executable, any args are allowed (or none)
        if (!allowed.args || allowed.args.length === 0) {
            return true;
        }
        // Check if the provided args match the allowed args exactly
        return JSON.stringify(args) === JSON.stringify(allowed.args);
    });
}
//# sourceMappingURL=command_allowlist.js.map