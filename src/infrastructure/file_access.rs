use std::path::{Path, PathBuf};
use std::fs;
use std::io;
use anyhow::{Context, Result};

/// Trait defining restricted file access operations.
pub trait FileAccess: Send + Sync {
    /// Reads the contents of a file if it's within the allowed paths.
    fn read_file(&self, path: &Path) -> Result<String>;
    /// Checks if a file exists and is within the allowed paths.
    fn exists(&self, path: &Path) -> Result<bool>;
}

/// Implementation of file access that enforces restricted paths.
pub struct RestrictedFileAccess {
    allowed_base_paths: Vec<PathBuf>,
}

impl RestrictedFileAccess {
    pub fn new(allowed_base_paths: Vec<PathBuf>) -> Self {
        Self {
            allowed_base_paths,
        }
    }

    /// Verifies if the given path is within any of the allowed base paths.
    fn is_path_allowed(&self, path: &Path) -> bool {
        let absolute_path = fs::canonicalize(path).ok().unwrap_or_else(|| path.to_path_buf());
        for base in &self.allowed_base_paths {
            let absolute_base = fs::canonicalize(base).ok().unwrap_or_else(|| base.to_path_buf());
            if absolute_path.starts_with(&absolute_d_base_paths {
            let absolute_base = fs::canonicalize(base).ok().unwrap_or_else(|| base.to_path_buf());
            if absolute_path.starts_with(&absolute_base) {
                return true;
            }
        }
        false
    }
}

impl FileAccess for RestrictedFileAccess {
    fn read_file(&self, path: &Path) -> Result<String> {
        if !self.is_path_allowed(path) {
            return Err(anyhow::anyhow!("Access denied: Path is outside of allowed locations."));
        }

        fs::read_to_string(path).context("Failed to read file")
    }

    fn exists(&self, path: &Path) -> Result<bool> {
        if !self.is_path_allowed(path) {
            return Err(anyhow::anyhow!("Access denied: Path is outside of allowed locations."));
        }

        Ok(path.exists())
    }
}
