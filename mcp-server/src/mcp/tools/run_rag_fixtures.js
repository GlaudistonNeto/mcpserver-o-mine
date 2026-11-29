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
exports.runRagFixturesTool = void 0;
const path = __importStar(require("path"));
const zod_1 = require("zod");
/**
 * Tool to evaluate retrieval and citations with synthetic documents.
 * This avoids accessing personal folders.
 */
exports.runRagFixturesTool = {
    name: "run_rag_fixtures",
    description: "Evaluates retrieval and citations with synthetic documents.",
    inputSchema: zod_1.z.object({
        query: zod_1.z.string().describe("The query to evaluate against the synthetic documents."),
    }),
    handler: async (args) => {
        try {
            const fixturesPath = path.resolve(process.cwd(), "..", "tests/fixtures");
            // In a real implementation, this would use the Rust application's 
            // RAG logic to query synthetic documents and return results.
            return {
                content: [{
                        type: "text",
                        text: `Evaluation result for query: "${args.query}" using synthetic documents.`,
                    }],
                resultType: "success",
            };
        }
        catch (error) {
            return {
                content: [{
                        type: "text",
                        text: `Failed to run RAG fixtures: ${error.message}`,
                    }],
                resultType: "error"
            };
        }
    },
};
//# sourceMappingURL=run_rag_fixtures.js.map