"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkOllamaTool = void 0;
const node_fetch_1 = __importDefault(require("node-fetch"));
/**
 * Tool to check if the local Ollama service is available.
 */
exports.checkOllamaTool = {
    name: "check_ollama",
    description: "Checks if the local Ollama service is reachable.",
    inputSchema: {
        type: "object",
        properties: {},
    },
    handler: async () => {
        try {
            const response = await (0, node_fetch_1.default)("http://localhost:11434", {
                method: "GET",
            });
            if (response.ok) {
                return {
                    content: "Ollama is reachable.",
                };
            }
            else {
                return {
                    error: `Ollama service returned status: ${response.status}`,
                };
            }
        }
        catch (error) {
            return {
                error: "Ollama service is not reachable on localhost:11434",
            };
        }
    },
};
//# sourceMappingURL=check_ollama.js.map