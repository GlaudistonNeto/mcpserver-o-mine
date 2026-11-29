"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkOllamaTool = void 0;
const node_fetch_1 = __importDefault(require("node-fetch"));
const zod_1 = require("zod");
/**
 * Tool to check if the local Ollama service is available.
 */
exports.checkOllamaTool = {
    name: "check_ollama",
    description: "Checks if the local Ollama service is reachable.",
    inputSchema: zod_1.z.object({}),
    handler: async () => {
        try {
            const response = await (0, node_fetch_1.default)("http://localhost:11434", {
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
            }
            else {
                return {
                    content: [{
                            type: "text",
                            text: `Ollama service returned status: ${response.status}`,
                        }],
                    resultType: "error",
                };
            }
        }
        catch (error) {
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
//# sourceMappingURL=check_ollama.js.map