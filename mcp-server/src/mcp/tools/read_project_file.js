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
exports.readProjectFileTool = void 0;
const fs = __importStar(require("fs/promises"));
const zod_1 = require("zod");
const path_validator_js_1 = require("../../infrastructure/path_validator.js");
/**
 * Tool to read a project file.
 * This should be used to get the content of specific files in the repository.
 */
exports.readProjectFileTool = {
    name: "read_project_file",
    description: "Read the content of a project file.",
    inputSchema: zod_1.z.object({
        filePath: zod_1.z.string().describe("The relative path to the file within the repository."),
    }),
    handler: async (args) => {
        try {
            const absolutePath = path_validator_js_1.PathValidator.validate(args.filePath);
            const content = await fs.readFile(absolutePath, "utf-8");
            return {
                content: [{
                        type: "text",
                        text: content,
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
//# sourceMappingURL=read_project_file.js.map