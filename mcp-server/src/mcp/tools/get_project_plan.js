"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProjectPlanTool = void 0;
const fs = __importStar(require("fs/promises"));
const path = __importStar(require("path"));
const zod_1 = require("zod");
const config_js_1 = require("../../config.js");
const roadmap_analyzer_js_1 = require("../../application/roadmap_analyzer.js");
/**
 * Tool to read the project plan from prompt.md.
 */
exports.getProjectPlanTool = {
    name: "get_project_plan",
    description: "Reads the project plan and reports the current roadmap status.",
    inputSchema: zod_1.z.object({}),
    handler: async () => {
        try {
            // Use the project root from CONFIG to locate prompt.md
            const filePath = path.resolve(config_js_1.CONFIG.PROJECT_ROOT, "prompt.md");
            const content = await fs.readFile(filePath, "utf-8");
            // Now also fetch the status from the RoadmapAnalyzer
            const { stages } = await roadmap_analyzer_js_1.RoadmapAnalyzer.analyzeStatus();
            return {
                content: [{
                        type: "text",
                        text: `Project Plan:\n${content}`,
                    }],
                resultType: "success",
            };
        }
        catch (error) {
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
//# sourceMappingURL=get_project_plan.js.map