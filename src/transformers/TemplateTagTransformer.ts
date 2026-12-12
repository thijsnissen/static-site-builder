import { runInNewContext } from "node:vm";
import type { State, Transformer } from "../types/types.ts";

export const TemplateTagTransformer: Transformer = async ({ context, input }: State) => {
    const parts: string[] = [];
    let offset = 0;

    for (const match of input.matchAll(/<%([\s\S]*?)%>/g)) {
        parts.push(input.slice(offset, match.index));

        const value: unknown = await runInNewContext(match[1], { ...context });

        parts.push(String(value));
        offset = match.index + match[0].length;
    }

    parts.push(input.slice(offset));

    return { context, input: parts.join("") };
};
