"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProjectStatusTool = void 0;
const roadmap_analyzer_js_1 = require("../../application/roadmap_analyzer.js");
/**
 * Tool to check the current project status.
 * It compares the roadmap stages in prompt.md with the actual code.
 */
exports.getProjectStatusTool = {
    name: "get_project_status",
    description: "Compares the roadmap stages in prompt.md with the actual code and reports what appears incomplete.",
    inputSchema: {
        type: "object",
        properties: {},
    },
    handler: async () => {
        try {
            const analysis = await roadmap_analyzer_js_1.RoadmapAnalyzer.analyzeStatus();
            return {
                content: [
                    {
                        summary: analysis.summary,
                        stages: analysis.stages,
                    },
                ],
            };
        }
        catch (error) {
            return {
                error: `Could not analyze project status: ${error.message}`,
            };
        }
    },
};
//# sourceMappingURL=get_project_status.js.map