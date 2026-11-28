import fetch from "node-fetch";
import { z } from "zod";

/**
 * Tool to check if the local Ollama service is available.
 */

export const checkOllamaTool = {
  name: "check_ollama",
  description: "Checks if the local Ollama service is reachable.",
  inputSchema: z.object({}),
  handler: async () => {
    try {
      const response = await fetch("http://localhost:11434", {
        method: "GET",
      });

      if (response.ok) {
        return {
          content: [{
            type: "text",
            text: "Ollama is reachable.",
          }],
          resultType: "success",
        };
      } else {
        return {
          content: [{
            type: "text",
            text: `Ollama service returned status: ${response.status}`,
          }],
          resultType: "error",
        };
      }
    } catch (error: any) {
      return {
        content: [{
          type: "text",
          text: "Ollama service is not reachable on localhost:11434",
        }],
        resultType: "error",
      };
    }
  },
};
