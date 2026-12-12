import { join, sep } from "node:path";
import type { Transformer } from "../types/types.ts";

export function transform(transformers: readonly Transformer[]): Transformer {
    return async (state) => {
        for (const transformer of transformers) {
            state = await transformer(state);
        }

        return state;
    };
}

export function containsPath(parent: string, child: string): boolean {
    return child === parent || child.startsWith(join(parent, sep));
}
