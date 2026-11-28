import { z } from "zod";
/**
 * Tool to check if the local Ollama service is available.
 */
export declare const checkOllamaTool: {
    name: string;
    description: string;
    inputSchema: z.ZodObject<{}, z.core.$strip>;
    handler: () => Promise<{
        content: {
            type: string;
            text: string;
        }[];
        resultType: string;
    }>;
};
