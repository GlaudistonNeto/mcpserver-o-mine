import { z } from "zod";
/**
 * Tool to check for privacy violations by scanning logs and
 * checking for remote data transmission.
 */
export declare const checkPrivacyTool: {
    name: string;
    description: string;
    inputSchema: z.ZodObject<{
        file_path: z.ZodString;
    }, z.core.$strip>;
    handler: (args: {
        file_path: string;
    }) => Promise<{
        content: {
            type: string;
            text: string;
        }[];
        resultType: string;
    }>;
};
