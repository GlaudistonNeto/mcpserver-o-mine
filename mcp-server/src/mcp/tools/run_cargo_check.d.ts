/**
 * Tool to run 'cargo check' on the Rust project.
 */
export declare const runCargoCheckTool: {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {};
    };
    handler: () => Promise<{
        error: string;
        content?: undefined;
    } | {
        content: string;
        error?: undefined;
    }>;
};
