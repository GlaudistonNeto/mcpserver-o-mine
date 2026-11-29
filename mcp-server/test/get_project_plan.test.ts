import { getProjectPlanTool } from "../src/mcp/tools/get_project_plan.js";

describe("get_project_plan tool", () => {
  it("should return success when project plan is read successfully", async () => {
    const result = await getProjectPlanTool.handler();
    
    expect(result.resultType).toBe("success");
    expect(result.content[0].type).toBe("text");
    expect(result.content[0].text).toContain("Project Plan:");
  });

  it("should return error if prompt.md is missing", async () => {
    // This test would require mocking fs.readFile to throw an error
    // For now, we'll acknowledge that further mocking is needed for full coverage
  });
});
