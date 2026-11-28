import { RoadmapAnalyzer } from "../src/application/roadmap_analyzer.js";
import { ROADMAP_STAGES } from "../src/domain/roadmap.js";

describe("RoadmapAnalyzer", () => {
  it("should return all stages with status 'Completed' if they are marked as completed in domain", async () => {
    const analysis = await RoadmapAnalyzer.analyzeStatus();
    
    // The test depends on the current state of ROADMAP_STAGES in the domain file
    const expectedStatuses = ROADMAP_STAGES.map(stage => stage.isCompleted ? "Completed" : "Incomplete");
    
    expect(analysis.stages).toEqual(
      ROADMAP_STAGES.map((stage, index) => ({
        stage: stage.title,
        status: expectedStatuses[index],
        requirements: stage.requirements,
      }))
    );
  });

  it("should throw an error if stageId is not found", async () => {
    await expect(RoadmapAnalyzer.verifyStage(999)).rejects.toThrow("Stage with ID 999 not found.");
  });
});
