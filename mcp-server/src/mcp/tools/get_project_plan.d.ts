/**
 * Tool to read the project plan from prompt.md.
 */
export declare const getProjectPlanTool: {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {};
    };
    handler: () => Promise<{
        content: string;
        status_analysis: {
            stage: string;
            status: string;
            requirements: string[];
        }[];
        error?: undefined;
    } | {
        error: string;
        content?: undefined;
        status_analysis?: undefined;
    }>;
};
