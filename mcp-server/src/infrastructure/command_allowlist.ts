/**
 * Defines a set of allowed commands for the MCP server to execute.
 * This prevents unauthorized commands from being run.
 */
export const ALLOWED_COMMANDS = [
  { executable: "cargo", args: ["check"] },
  { executable: "cargo", args: ["test"] },
  { executable: "tsc", args: [] },
  { executable: "node", args: [] },
  { executable: "curl", args: [] },
  { executable: "grep", args: [] },
] as const;

/**
 * Validates a command against the allowlist.
 * @param commandStr The command to execute (e.g., "cargo check").
 * @returns True if the command is allowed, false otherwise.
 */
export function isCommandAllowed(commandStr: string): boolean {
  const parts = commandStr.trim().split(/\s+/);
  const executable = parts[0];
  const args = parts.slice(1);

  return ALLOWED_COMMANDS.some(allowed => {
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
