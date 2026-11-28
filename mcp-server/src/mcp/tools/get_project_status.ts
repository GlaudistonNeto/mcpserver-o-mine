import { z } from "zod";
import { RoadmapAnalyzer } from "../../application/roadmap_analyzer.js";

/**
 * Tool to check the current project status.
 * It compares the roadmap stages in prompt.md with the actual code.
 */

export const getProjectStatusTool = {
  name: "get_project_status",
  description: "Compares the roadmap stages in prompt.md with the actual code and reports what appears incomplete.",
  inputSchema: z.object({}),
  handler: async () => {
    try {
      const analysis = await RoadmapAnalyzer.analyzeStatus();
      return {
        content: [{
          type: "text",
          text: `Summary: ${analysis.summary}\n\nStages:\n${JSON.stringify(analysis.stages, null, 2)}`,
        }],
        resultType: "success",
      };
    } catch (error: any) {
      return {
        content: [{
          type: "text",
          text: `Could not analyze project status: ${error.message}`,
        }],
        resultType: "error",
      };
    }
  },
};
