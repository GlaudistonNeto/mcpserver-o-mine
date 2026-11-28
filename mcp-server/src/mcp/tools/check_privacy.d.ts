/**
 * Tool to check for privacy violations by scanning logs and
 * checking for remote data transmission.
 */
export declare const checkPrivacyTool: {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            file_path: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
    handler: (args: {
        file_path: string;
    }) => Promise<{
        content: string;
        error?: undefined;
    } | {
        error: string;
        content?: undefined;
    }>;
};
