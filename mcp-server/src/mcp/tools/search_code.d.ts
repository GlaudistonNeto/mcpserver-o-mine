/**
 * Tool to search for code in the repository.
 * This should be used to find functions, modules, and calls.
 */
export declare const searchCodeTool: {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            query: {
                type: string;
                description: string;
            };
            path: {
                type: string;
                description: string;
                default: string;
            };
        };
        required: string[];
    };
    handler: (args: {
        query: string;
        path?: string;
    }) => Promise<{
        error: string;
        content?: undefined;
    } | {
        content: {
            file: string;
            content: string;
        }[];
        error?: undefined;
    }>;
};
