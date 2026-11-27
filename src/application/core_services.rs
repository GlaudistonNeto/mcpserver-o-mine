use std::path::PathBuf;
use std::fs;
use std::process::Command;
use anyhow::Result;
use crate::domain::roadmap::{ProjectPlan, RoadmapStage};
use crate::domain::repository::{CodeSnippet, VerificationResult, RepositoryState};

pub struct CodebaseExplorer;

impl CodebaseExplorer {
    pub fn search_code(&self, query: &str) -> Result<Vec<CodeSnippet>> {
        // For a real implementation, we'd use a crate like `grep` or `ripgrep` 
        // or index the codebase. For now, we use a simple grep-like approach.
        let output = Command::new("grep")
            .arg("-r")
            .arg(query)
            .arg(".")
            .output()
            .context("Failed to execute grep command")?;

        let stdout = String::from_utf8_lossy(&output.stdout);
        let mut snippets = Vec::new();

        for line in stdout.lines() {
            if let Some(path) = line.split(':').next() {
                // This is a simplification; real grep output format varies.
                snippets.push(CodeSnippet {
                    file_path: PathBuf::from(path.trim()),
                    line_numbers: vec![1], // Simplified
                    content: line.to_string(),
                });
            }
        }

        Ok(snippets)
    }

    pub fn read_project_file(&self, path: &str) -> Result<String> {
        let content = fs::read_to_string(path).context("Failed to read project file")?;
        Ok(content)
    }
}


pub struct VerificationEngine;

impl VerificationEngine {
    pub fn run_cargo_check(&self) -> Result<VerificationResult> {
        let output = Command::new("cargo")
            .arg("check")
            .output()?;
        
        Ok(VerificationResult {
            command: "cargo check".to_string(),
            success: output.status.success(),
            output: String::from_utf8_lossy(&output.stdout).to_string(),
        })
    }

    pub fn run_cargo_test(&self) -> Result<VerificationResult> {
        let output = Command::new("cargo")
            .arg("test")
            .output()?;
        
        Ok(VerificationResult {
            command: "cargo test".to_string(),
            success: output.status.success(),
            output: String::from_utf8_lossy(&output.stdout).to_string(),
        })
    }
}
