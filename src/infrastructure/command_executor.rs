use std::process::Command;
use std::io;
use anyhow::{Context, Result, anyhow};

/// Enum representing the set of allowed commands.
#[derive(Debug, Clone)]
pub enum AllowedCommand {
    CargoCheck,
    CargoTest,
}

impl AllowedCommand {
    pub fn as_str(&self) -> &'static str {
        match self {
            AllowedCommand::CargoCheck => "cargo check",
            AllowedCommand::CargoTest => "cargo test",
        }
    }
}

/// Implementation for executing allowed commands safely.
pub struct CommandExecutor;

impl CommandExecutor {
    /// Executes a command from the allowed list.
    pub fn execute_allowed(&self, command: AllowedCommand) -> Result<String> {
        let output = Command::new("cargo")
            .arg(command.as_str().split_whitespace().nth(1).unwrap())
            .output()
            .context("Failed to execute command")?;

        if output.status.success() {
            Ok(String::from_utf8_lossy(&output.stdout).to_string())
        } else {
            let stderr = String::from_utf8_lossy(&output.stderr);
            Err(anyhow!("Command failed with error: {}", stderr))
        }
    }
}
