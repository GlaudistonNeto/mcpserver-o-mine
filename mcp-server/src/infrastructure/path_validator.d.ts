/**
 * Validates that a path is within the allowed project directory.
 */
export declare class PathValidator {
    /**
     * Canonicalizes and validates a path.
     * @param inputPath The raw input path from the tool.
     * @returns The validated absolute path.
     * @throws Error if the path is outside the project root.
     */
    static validate(inputPath: string): string;
}
