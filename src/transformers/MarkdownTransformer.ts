import hljs from "highlight.js";
import { Marked } from "marked";
import { markedHighlight } from "marked-highlight";
import type { State, Transformer } from "../types/types.ts";

const markdown = new Marked(
    markedHighlight({
        emptyLangClass: "hljs",
        langPrefix: "hljs language-",
        highlight(code, lang) {
            const language = hljs.getLanguage(lang) ? lang : "plaintext";

            return hljs.highlight(code, { language }).value;
        },
    }),
);

export const MarkdownTransformer: Transformer = async ({ context, input }: State) => {
    if (!context.currentFilePath.endsWith(".md")) {
        return { context, input };
    }

    return {
        context: {
            ...context,
            currentFilePath: context.currentFilePath.replace(/\.md$/, ".html"),
        },
        input: await markdown.parse(input),
    };
};
