"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProjectStatusTool = void 0;
const zod_1 = require("zod");
const roadmap_analyzer_js_1 = require("../../application/roadmap_analyzer.js");
/**
 * Tool to check the current project status.
 * It compares the roadmap stages in prompt.md with the actual code.
 */
exports.getProjectStatusTool = {
    name: "get_project_status",
    description: "Compares the roadmap stages in prompt.md with the actual code and reports what appears incomplete.",
    inputSchema: zod_1.z.object({}),
    handler: async () => {
        try {
            const analysis = await roadmap_analyzer_js_1.RoadmapAnalyzer.analyzeStatus();
            return {
                content: [{
                        type: "text",
                        text: `Summary: ${analysis.summary}\n\nStages:\n${JSON.stringify(analysis.stages, null, 2)}`,
                    }],
                resultType: "success",
            };
        }
        catch (error) {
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
//# sourceMappingURL=get_project_status.js.map