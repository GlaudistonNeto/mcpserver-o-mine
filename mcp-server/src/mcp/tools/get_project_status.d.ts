/**
 * Tool to check the current project status.
 * It compares the roadmap stages in prompt.md with the actual code.
 */
export declare const getProjectStatusTool: {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {};
    };
    handler: () => Promise<{
        content: {
            summary: string;
            stages: {
                stage: string;
                status: string;
                requirements: string[];
            }[];
        }[];
        error?: undefined;
    } | {
        error: string;
        content?: undefined;
    }>;
};
