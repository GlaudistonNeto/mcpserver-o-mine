use std::path::PathBuf;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct CodeSnippet {
    pub file_path: PathBuf,
    pub line_numbers: Vec<u32>,
    pub content: String,
}

#[derive(Debug, Clone)]
pub struct VerificationResult {
    pub command: String,
    pub success: bool,
    pub output: String,
}

#[derive(Debug, Clone)]
pub struct RepositoryState {
    pub implemented_features: Vec<String>,
    pub pending_requirements: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct OllamaStatus {
    pub is_available: bool,
    pub version: Option<String>,
    pub endpoint: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RagEvaluationResult {
    pub retrieved_chunks: Vec<CodeSnippet>,
    pub citations: Vec<String>,
    pub score: f32,
    pub failure_reason: Option<String>,
}
