import * as fs from "fs/promises";
import * as path from "path";
import { z } from "zod";
import { PathValidator } from "../../infrastructure/path_validator.js";

/**
 * Tool to read a project file.
 * This should be used to get the content of specific files in the repository.
 */

export const readProjectFileTool = {
  name: "read_project_file",
  description: "Read the content of a project file.",
  inputSchema: z.object({
    filePath: z.string().describe("The relative path to the file within the repository."),
  }),
  handler: async (args: { filePath: string }) => {
    try {
      const absolutePath = PathValidator.validate(args.filePath);

      const content = await fs.readFile(absolutePath, "utf-8");
      return {
        content: [{
          type: "text",
          text: content,
        }],
        resultType: "success",
      };
    } catch (error: any) {
      return {
        content: [{
          type: "text",
          text: `Error: ${error.message}`,
        }],
        resultType: "error",
      };
    }
  },
};
