import { exec } from "child_process";
import { promisify } from "util";
import { z } from "zod";
import { CONFIG } from "../../config.js";
import { isCommandAllowed } from "../../infrastructure/command_allowlist.js";

const execPromise = promisify(exec);

/**
 * Tool to run 'cargo test' on the Rust project.
 */
export const runCargoTestTool = {
  name: "run_cargo_test",
  description: "Runs 'cargo test' on the Rust project to verify tests.",
  inputSchema: z.object({}),
  handler: async () => {
    const command = "cargo test";
    if (!isCommandAllowed(command)) {
      return {
        error: `Command '${command}' is not in the allowlist.`,
      };
    }

    try {
      const { stdout, stderr } = await execPromise(command, {
        cwd: CONFIG.PROJECT_ROOT,
      });
      return {
        content: [{
          type: "text",
          text: stdout + stderr,
        }],
        resultType: "success",
      };
    } catch (error: any) {
      return {
        content: [{
          type: "text",
          text: `Cargo test failed: ${error.message}`,
        }],
        resultType: "error",
      };
    }
  },
};

