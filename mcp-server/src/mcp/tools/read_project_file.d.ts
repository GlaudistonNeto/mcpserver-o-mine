import { z } from "zod";
/**
 * Tool to read a project file.
 * This should be used to get the content of specific files in the repository.
 */
export declare const readProjectFileTool: {
    name: string;
    description: string;
    inputSchema: z.ZodObject<{
        filePath: z.ZodString;
    }, z.core.$strip>;
    handler: (args: {
        filePath: string;
    }) => Promise<{
        content: {
            type: string;
            text: string;
        }[];
        resultType: string;
    }>;
};
