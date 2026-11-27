use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum RoadmapStage {
    FolderSelection,
    LocalIndexing,
    TextExtractionAndChunking,
    GeneratingEmbeddings,
    LexicalAndSemanticRetrieval,
    IncrementalUpdates,
    VerifiableSources,
    ErrorHandler,
    Privacy,
    ValidationWithSyntheticData,
}

impl From<RoadmapStage> for &'static str {
    fn from(&self) -> Self {
        match self {
            RoadmapStage::FolderSelection => "Folder Selection",
            RoadmapStage::LocalIndexing => "Local Indexing",
            RoadmapStage::TextExtractionAndChunking => "Text Extraction and Chunking",
            RoadmapStage::GeneratingEmbeddings => "Generating Embeddings",
            RoadmapStage::LexicalAndSemanticRetrieval => "Lexical and Semantic Retrieval",
            RoadmapStage::IncrementalUpdates => "Incremental Updates",
            RoadmapStage::VerifiableSources => "Verifiable Sources",
            RoadmapStage::ErrorHandler => "Error Handling",
            RoadmapStage::Privacy => "Privacy",
            RoadmapStage::ValidationWithSyntheticData => "Validation with Synthetic Data",
        }
    }
}

pub struct ProjectPlan {
    pub current_stage: RoadmapStage,
    pub completed_stages: Vec<RoadmapStage>,
    pub requirements_met: Vec<String>,
}

impl ProjectPlan {
    pub fn new() -> Self {
        Self {
            current_stage: RoadmapStage::FolderSelection,
            completed_stages: Vec::new(),
            requirements_met: Vec::new(),
        }
    }
}
