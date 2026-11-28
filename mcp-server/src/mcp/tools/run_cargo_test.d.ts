import { z } from "zod";
/**
 * Tool to run 'cargo test' on the Rust project.
 */
export declare const runCargoTestTool: {
    name: string;
    description: string;
    inputSchema: z.ZodObject<{}, z.core.$strip>;
    handler: () => Promise<{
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
