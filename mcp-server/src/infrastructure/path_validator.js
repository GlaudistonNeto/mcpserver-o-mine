"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PathValidator = void 0;
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const config_js_1 = require("../config.js");
/**
 * Validates that a path is within the allowed project directory.
 */
class PathValidator {
    /**
     * Canonicalizes and validates a path.
     * @param inputPath The raw input path from the tool.
     * @returns The validated absolute path.
     * @throws Error if the path is outside the project root.
     */
    static validate(inputPath) {
        // Resolve the path relative to the project root and canonicalize
        const projectRoot = fs_1.default.realpathSync(config_js_1.CONFIG.PROJECT_ROOT);
        let absolutePath = path_1.default.resolve(projectRoot, inputPath);
        try {
            // Canonicalize the path by resolving symlinks and relative components
            absolutePath = fs_1.default.realpathSync(absolutePath);
        }
        catch (e) {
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
exports.PathValidator = PathValidator;
//# sourceMappingURL=path_validator.js.map