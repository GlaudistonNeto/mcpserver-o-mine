/**
 * Tool to check if the local Ollama service is available.
 */
export declare const checkOllamaTool: {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {};
    };
    handler: () => Promise<{
        content: string;
        error?: undefined;
    } | {
        error: string;
        content?: undefined;
    }>;
};
