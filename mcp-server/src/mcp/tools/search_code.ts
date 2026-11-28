import { execFile } from "child_process";
import { promisify } from "util";
import { z } from "zod";
import { isCommandAllowed } from "../../infrastructure/command_allowlist.js";
import { CONFIG } from "../../config.js";
import path from "path";

const execFilePromise = promisify(execFile);

/**
 * Tool to search for code in the repository.
 * This should be used to find functions, modules, and calls.
 */
export const searchCodeTool = {
  name: "search_code",
  description: "Search for code in the Rust project repository. Returns relevant files and code snippets.",
  inputSchema: z.object({
    query: z.string().describe("The search query (e.g., a function name, a keyword)."),
    path: z.string().optional().default("."),
  }),
  handler: async (args: { query: string; path?: string }) => {
    const query = args.query;
    const searchPath = args.path || ".";

    if (!isCommandAllowed("grep")) {
      return {
        error: "Command 'grep' is not allowed.",
      };
    }

    // Construct the target directory
    const targetDir = path.resolve(CONFIG.PROJECT_ROOT, searchPath);
    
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
        content: stdout.split("\n").map((line: string) => {
          const parts = line.split(":");
          if (parts.length >= 2) {
            return {
              type: "text",
              text: `File: ${path.relative(CONFIG.PROJECT_ROOT, parts[0])}\nContent: ${parts.slice(1).join(":").trim()}`,
            };
          }
          return {
            type: "text",
            text: line,
          };
        }),
        resultType: "success",
      };
    } catch (error: any) {
      // grep returns exit code 1 if no matches are found
      return {
        content: [],
        resultType: "success",
      };
    }
  },
};
