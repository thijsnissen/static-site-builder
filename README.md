# Static Site Builder

A static site generator using composable string transformers: Markdown, front matter, and template tags.

## Installation

```sh
npm install github:thijsnissen/static-site-builder#1.0.0
```

## Usage

Call the generator from your own project:

```ts
import staticSiteBuilder, { defaultConfig } from "static-site-builder";

const result = await staticSiteBuilder(defaultConfig);
```

The default configuration reads `./src`, writes to `./dist`, skips files and directories starting with `_`, and applies front
matter, template tags, then Markdown transformation. The `extensions` list selects source files for transformation,
defaulting to `.md`, `.html`, `.txt`, `.css` and `.js`. Other files are copied unchanged, including binary assets. Paths are
resolved relative to the working directory. The output directory is deleted and recreated on each build.

Template tags execute JavaScript. Only build trusted content. `node:vm` is not a security sandbox.

## Example

See `example/` for a small Tailwind site demonstrating the built-in transformers, includes, context, and asset copying.
