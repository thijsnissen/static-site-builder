export type BuildResult = {
    readonly inputPath: string;
    readonly outputPath: string;
};

export type Config = {
    readonly inputPath: string;
    readonly outputPath: string;
    readonly skipPrefix: string;
    readonly extensions: readonly string[];
    readonly transformers: readonly Transformer[];
};

export type Context = Readonly<Record<string, unknown>>;

export type TransformerContext = Context & {
    readonly currentFilePath: string;
    readonly include: (path: string) => Promise<string>;
};

export type State = {
    readonly context: TransformerContext;
    readonly input: string;
};

export type Transformer = (state: State) => Promise<State>;
