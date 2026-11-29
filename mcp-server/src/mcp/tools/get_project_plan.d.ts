import { z } from "zod";
/**
 * Tool to read the project plan from prompt.md.
 */
export declare const getProjectPlanTool: {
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
