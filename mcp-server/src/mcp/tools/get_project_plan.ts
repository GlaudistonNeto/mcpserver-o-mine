import * as fs from "fs/promises";
import * as path from "path";
import { z } from "zod";
import { CONFIG } from "../../config.js";
import { ROADMAP_STAGES } from "../../domain/roadmap.js";
import { RoadmapAnalyzer } from "../../application/roadmap_analyzer.js";

/**
 * Tool to read the project plan from prompt.md.
 */

export const getProjectPlanTool = {
  name: "get_project_plan",
  description: "Reads the project plan and reports the current roadmap status.",
  inputSchema: z.object({}),
  handler: async () => {
    try {
      // Use the project root from CONFIG to locate prompt.md
      const filePath = path.resolve(CONFIG.PROJECT_ROOT, "prompt.md");
      const content = await fs.readFile(filePath, "utf-8");

      // Now also fetch the status from the RoadmapAnalyzer
      const { stages } = await RoadmapAnalyzer.analyzeStatus();
      
      return {
        content: [{
          type: "text",
          text: `Project Plan:\n${content}`,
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

