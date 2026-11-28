/**
 * Tool to evaluate retrieval and citations with synthetic documents.
 * This avoids accessing personal folders.
 */
export declare const runRagFixturesTool: {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            query: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
    handler: (args: {
        query: string;
    }) => Promise<{
        content: string;
        error?: undefined;
    } | {
        error: string;
        content?: undefined;
    }>;
};
