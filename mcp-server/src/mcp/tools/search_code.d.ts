import { z } from "zod";
/**
 * Tool to search for code in the repository.
 * This should be used to find functions, modules, and calls.
 */
export declare const searchCodeTool: {
    name: string;
    description: string;
    inputSchema: z.ZodObject<{
        query: z.ZodString;
        path: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    }, z.core.$strip>;
    handler: (args: {
        query: string;
        path?: string;
    }) => Promise<{
        error: string;
        content?: undefined;
        resultType?: undefined;
    } | {
        content: {
            type: string;
            text: string;
        }[];
        resultType: string;
        error?: undefined;
    }>;
};
