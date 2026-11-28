import path from "path";
import fs from "fs";
import { CONFIG } from "../config.js";

/**
 * Validates that a path is within the allowed project directory.
 */
export class PathValidator {
  /**
   * Canonicalizes and validates a path.
   * @param inputPath The raw input path from the tool.
   * @returns The validated absolute path.
   * @throws Error if the path is outside the project root.
   */
  static validate(inputPath: string): string {
    // Resolve the path relative to the project root and canonicalize
    const projectRoot = fs.realpathSync(CONFIG.PROJECT_ROOT);
    
    let absolutePath = path.resolve(projectRoot, inputPath);

    try {
      // Canonicalize the path by resolving symlinks and relative components
      absolutePath = fs.realpathSync(absolutePath);
    } catch (e) {
      // If the path doesn't exist, we still resolve the absolute path
      // but it won't be canonicalized by realpathSync.
    }
    
    // Ensure the path is actually within the project root
    if (!absolutePath.startsWith(projectRoot)) {
      throw new Error(`Security Violation: Path ${inputPath} is outside the project root.`);
    }

    return absolutePath;
  }
}

