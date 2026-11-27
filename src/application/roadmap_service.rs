use crate::domain::roadmap::{ProjectPlan, RoadmapStage};

pub struct RoadmapService {
    pub plan: ProjectPlan,
}

impl RoadmapService {
    pub fn new() -> Self {
        Self {
            plan: ProjectPlan::new(),
        }
    }

    pub fn get_current_stage(&self) -> RoadmapStage {
        self.plan.current_stage
    }

    pub fn identify_missing_requirements(&self) -> Vec<String> {
        let mut missing = Vec::new();
        let mut fs = std::fs::File::open("/home/spike/mcpserver-o-mine/prompt.md").ok()?;
        let mut content = String::new();
        fs.read_to_string(&mut content).ok()?;

        // This is a simplified check. In a production version, 
        // we would parse the prompt.md more robustly.
        if content.contains("Folder Selection") && !std::path::Path::new("src/domain").exists() {
            missing.push("Folder Selection logic not found".to_string());
        }

        missing
    }

}
