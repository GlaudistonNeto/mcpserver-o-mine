"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ROADMAP_STAGES = void 0;
exports.ROADMAP_STAGES = [
    {
        id: 1,
        title: "Folder Selection",
        description: "Allow users to select folders to be indexed by the Rust application.",
        requirements: ["User interface for folder selection", "Validation of selected paths"],
        isCompleted: false,
    },
    {
        id: 2,
        title: "Local Indexing",
        description: "Implement local indexing of files and metadata.",
        requirements: ["Metadata extraction logic", "Indexing engine integration"],
        isCompleted: false,
    },
    {
        id: 3,
        title: "Text Extraction and Chunking",
        description: "Extract text from documents and split into chunks for RAG.",
        requirements: ["Text extraction utilities", "Chunking strategies"],
        isCompleted: false,
    },
    {
        id: 4,
        title: "Embedding Generation",
        description: "Generate embeddings using Ollama.",
        requirements: ["Ollama integration", "Embedding model selection"],
        isCompleted: false,
    },
    {
        id: 5,
        title: "Lexical and Semantic Retrieval",
        description: "Implement hybrid retrieval using lexical and semantic methods.",
        requirements: ["Vector database integration", "Lexical search implementation"],
        isCompleted: false,
    },
    {
        id: 6,
        title: "Incremental Updates",
        description: "Support incremental updates to the index.",
        requirements: ["Change detection logic", "Partial re-indexing"],
        isCompleted: false,
    },
    {
        id: 7,
        title: "Verifiable Sources",
        description: "Ensure all retrieved information has verifiable sources.",
        requirements: ["Citation generation", "Source mapping"],
        isCompleted: false,
    },
    {
        id: 8,
        title: "Error Handling",
        description: "Robust error handling across all components.",
        requirements: ["Global error handling", "Retry logic"],
        isCompleted: false,
    },
    {
        id: 9,
        title: "Privacy",
        description: "Ensure personal documents are not accessed or transmitted.",
        requirements: ["Path allowlisting", "Privacy checks"],
        isCompleted: false,
    },
    {
        id: 10,
        title: "Synthetic Data Validation",
        description: "Validate RAG and citations with synthetic data.",
        requirements: ["Synthetic data generator", "Validation tests"],
        isCompleted: false,
    },
];
//# sourceMappingURL=roadmap.js.map