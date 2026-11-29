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
exports.checkPrivacyTool = void 0;
const fs = __importStar(require("fs/promises"));
const zod_1 = require("zod");
const path_validator_js_1 = require("../../infrastructure/path_validator.js");
/**
 * Tool to check for privacy violations by scanning logs and
 * checking for remote data transmission.
 */
exports.checkPrivacyTool = {
    name: "check_privacy",
    description: "Checks for privacy violations such as remote data transmission or logging of sensitive information.",
    inputSchema: zod_1.z.object({
        file_path: zod_1.z.string().describe("The path to the file to check for privacy violations."),
    }),
    handler: async (args) => {
        try {
            const absolutePath = path_validator_js_1.PathValidator.validate(args.file_path);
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
        }
        catch (error) {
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
//# sourceMappingURL=check_privacy.js.map