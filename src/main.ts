import { copyFile, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import type { BuildResult, Config, Context, State, TransformerContext } from "./types/types.ts";
import { containsPath, transform } from "./utils/utils.ts";

export default async function staticSiteBuilder(config: Config, context: Context = {}): Promise<BuildResult> {
    const resolved: Config = {
        ...config,
        inputPath: resolve(config.inputPath),
        outputPath: resolve(config.outputPath),
    };
    const { inputPath, outputPath } = resolved;

    async function loop(dir: string): Promise<void> {
        const entries = await readdir(dir, { withFileTypes: true });

        await Promise.all(
            entries
                .filter((entry) => !entry.name.startsWith(config.skipPrefix))
                .map((entry) => {
                    const path = join(dir, entry.name);

                    return entry.isDirectory() ? loop(path) : processFile(resolved, context, path);
                }),
        );
    }

    const input = await stat(inputPath);

    if (
        !input.isDirectory() ||
        containsPath(outputPath, inputPath) ||
        containsPath(inputPath, outputPath) ||
        containsPath(outputPath, process.cwd())
    ) {
        throw new Error(`Invalid input/output path: ${config.inputPath}, ${config.outputPath}`);
    }

    await rm(outputPath, { recursive: true, force: true });
    await mkdir(outputPath, { recursive: true });
    await loop(inputPath);

    return { inputPath, outputPath };
}

async function processFile(config: Config, context: Context, path: string): Promise<void> {
    if (config.extensions.some((extension) => path.endsWith(extension))) {
        const output = await renderFile(config, context, path);

        await mkdir(dirname(output.context.currentFilePath), { recursive: true });
        await writeFile(output.context.currentFilePath, output.input, "utf8");
    } else {
        const outputPath = join(config.outputPath, relative(config.inputPath, path));

        await mkdir(dirname(outputPath), { recursive: true });
        await copyFile(path, outputPath);
    }
}

async function renderFile(config: Config, context: Context, path: string): Promise<State> {
    const input = await readFile(path, "utf8");

    function withInclude(context: Context & { readonly currentFilePath: string }): TransformerContext {
        return {
            ...context,
            include: async (file: string): Promise<string> => {
                const output = await renderFile(config, context, resolve(dirname(path), file));

                return output.input;
            },
        };
    }

    const transformers = config.transformers.map(
        (transformer) => (state: State) => transformer({ ...state, context: withInclude(state.context) }),
    );

    return transform(transformers)({
        context: withInclude({
            ...context,
            currentFilePath: join(config.outputPath, relative(config.inputPath, path)),
        }),
        input,
    });
}
