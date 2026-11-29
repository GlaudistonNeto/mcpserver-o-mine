import { z } from "zod";
/**
 * Tool to evaluate retrieval and citations with synthetic documents.
 * This avoids accessing personal folders.
 */
export declare const runRagFixturesTool: {
    name: string;
    description: string;
    inputSchema: z.ZodObject<{
        query: z.ZodString;
    }, z.core.$strip>;
    handler: (args: {
        query: string;
    }) => Promise<{
        content: {
            type: string;
            text: string;
        }[];
        resultType: string;
    }>;
};
