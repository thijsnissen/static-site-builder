import { defineConfig } from "eslint/config";
import tsEslint from "typescript-eslint";

export default defineConfig([
    {
        ignores: ["dist/**/*", "example/**/*"],
    },
    ...tsEslint.configs.recommendedTypeChecked.map((config) => ({
        ...config,
        files: ["src/**/*.ts", "test/**/*.ts"],
    })),
    {
        files: ["src/**/*.ts", "test/**/*.ts"],
        languageOptions: {
            parserOptions: {
                project: true,
            },
        },
        rules: {
            "no-console": ["warn", { allow: ["error"] }],
            "no-debugger": "error",
        },
    },
]);
