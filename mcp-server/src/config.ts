/**
 * Project configuration constants.
 * AI_ASSISTANT_ROOT may point to the workspace served by this MCP process.
 */
export const CONFIG = {
  MCP_ROOT: "/home/spike/mcpserver-o-mine",
  PROJECT_ROOT: process.env.AI_ASSISTANT_ROOT || process.cwd(),
};
