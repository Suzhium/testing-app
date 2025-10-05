import { readFileSync } from "node:fs";
// biome-ignore lint:
import path from "path";

import react from "@vitejs/plugin-react-swc";
import { defineConfig, loadEnv } from "vite";
import { createHtmlPlugin } from "vite-plugin-html";
import tsconfigPaths from "vite-tsconfig-paths";  

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const readme = readFileSync("README.md", "utf8");

export default defineConfig(({ mode }) => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };

  return {
    plugins: [
      tsconfigPaths(),
      react(),
      createHtmlPlugin({ template: "index.html" }),
    ],
    define: {
      APP_VERSION: JSON.stringify(pkg.version),
      APP_NAME: JSON.stringify(pkg.name),
      APP_DEV_CWD: JSON.stringify(process.cwd()),
      dependencies: JSON.stringify(pkg.dependencies),
      devDependencies: JSON.stringify(pkg.devDependencies),
      README: JSON.stringify(readme),
      pkg: JSON.stringify(pkg),
    },
    server: {
      port: 8080,
      headers: { "Cache-Control": "max-age=300" },
    },
    resolve: {
      alias: {
        process: "process/browser",
        "@styles": path.join(__dirname, "./src/styles"),
        crypto: "crypto-browserify",
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern-compiler", // or "modern"
        },
      },
    },
    publicDir: 'public'
  };
});
