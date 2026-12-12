import { TemplateTagTransformer } from "../transformers/TemplateTagTransformer.ts";
import { MarkdownTransformer } from "../transformers/MarkdownTransformer.ts";
import type { Config } from "../types/types.ts";
import { FrontmatterTransformer } from "../transformers/FrontmatterTransformer.ts";

export const defaultConfig: Config = {
    inputPath: "./src",
    outputPath: "./dist",
    skipPrefix: "_",
    extensions: [".md", ".html", ".txt", ".css", ".js"],
    transformers: [FrontmatterTransformer, TemplateTagTransformer, MarkdownTransformer],
};
