import * as fs from "fs/promises";
import * as path from "path";
import { z } from "zod";
import { PathValidator } from "../../infrastructure/path_validator.js";

/**
 * Tool to check for privacy violations by scanning logs and 
 * checking for remote data transmission.
 */

export const checkPrivacyTool = {
  name: "check_privacy",
  description: "Checks for privacy violations such as remote data transmission or logging of sensitive information.",
  inputSchema: z.object({
    file_path: z.string().describe("The path to the file to check for privacy violations."),
  }),
  handler: async (args: { file_path: string }) => {
    try {
      const absolutePath = PathValidator.validate(args.file_path);
      const content = await fs.readFile(absolutePath, "utf-8");

      // Basic privacy checks:
      // 1. Look for suspicious remote URLs (e.g., http://..., https://...)
      // 2. Look for potential sensitive information like email addresses
      const urlRegex = /https?:\/\/[^\s/$.?#].[^\s]*/g;
      const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

      const urls = content.match(urlRegex) || [];
      const emails = content.match(emailRegex) || [];

      if (urls.length > 0 || emails.length > 0) {
        return {
          content: [{
            type: "text",
            text: `Privacy check failed. Found ${urls.length} potential URLs and ${emails.length} potential email addresses.`,
          }],
          resultType: "error",
        };
      }

      return {
        content: [{
          type: "text",
          text: "Privacy check passed. No remote transmission or sensitive logging detected.",
        }],
        resultType: "success",
      };
    } catch (error: any) {
      return {
        content: [{
          type: "text",
          text: `Privacy check failed: ${error.message}`,
        }],
        resultType: "error",
      };
    }
  },
};
