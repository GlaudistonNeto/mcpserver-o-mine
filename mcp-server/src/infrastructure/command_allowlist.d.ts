/**
 * Defines a set of allowed commands for the MCP server to execute.
 * This prevents unauthorized commands from being run.
 */
export declare const ALLOWED_COMMANDS: readonly [{
    readonly executable: "cargo";
    readonly args: readonly ["check"];
}, {
    readonly executable: "cargo";
    readonly args: readonly ["test"];
}, {
    readonly executable: "tsc";
    readonly args: readonly [];
}, {
    readonly executable: "node";
    readonly args: readonly [];
}, {
    readonly executable: "curl";
    readonly args: readonly [];
}, {
    readonly executable: "grep";
    readonly args: readonly [];
}];
/**
 * Validates a command against the allowlist.
 * @param commandStr The command to execute (e.g., "cargo check").
 * @returns True if the command is allowed, false otherwise.
 */
export declare function isCommandAllowed(commandStr: string): boolean;
