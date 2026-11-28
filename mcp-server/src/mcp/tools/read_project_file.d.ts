/**
 * Tool to read a project file.
 * This should be used to get the content of specific files in the repository.
 */
export declare const readProjectFileTool: {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            filePath: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
    handler: (args: {
        filePath: string;
    }) => Promise<{
        content: string;
        error?: undefined;
    } | {
        error: string;
        content?: undefined;
    }>;
};
