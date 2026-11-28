/**
 * Tool to run 'cargo test' on the Rust project.
 */
export declare const runCargoTestTool: {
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
