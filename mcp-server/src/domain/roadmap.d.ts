export type RoadmapStage = {
    id: number;
    title: string;
    description: string;
    requirements: string[];
    isCompleted: boolean;
};
export declare const ROADMAP_STAGES: RoadmapStage[];
export interface ProjectStatus {
    currentStage: RoadmapStage;
    incompleteRequirements: string[];
}
