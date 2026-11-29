import { z } from "zod";
/**
 * Tool to check the current project status.
 * It compares the roadmap stages in prompt.md with the actual code.
 */
export declare const getProjectStatusTool: {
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
