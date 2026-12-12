import matter from "gray-matter";
import type { State, Transformer } from "../types/types.ts";

export const FrontmatterTransformer: Transformer = ({ context, input }: State) => {
    const { data, content } = matter(input);

    return Promise.resolve({
        context: { ...context, ...data, currentFilePath: context.currentFilePath },
        input: content,
    });
};
