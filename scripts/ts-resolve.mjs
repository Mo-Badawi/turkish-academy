// Minimal resolver so Node's built-in TypeScript stripping can run app modules:
// maps "@/x" to ./src/x and adds missing .ts/.tsx extensions.
import { existsSync, statSync } from "node:fs";
import { register } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

if (!globalThis.__taResolve) {
  globalThis.__taResolve = true;
  register(import.meta.url);
}

const SRC = new URL("../src/", import.meta.url);

function withExt(url) {
  const p = fileURLToPath(url);
  if (existsSync(p) && statSync(p).isFile()) return url;
  for (const ext of [".ts", ".tsx", "/index.ts"]) if (existsSync(p + ext)) return pathToFileURL(p + ext).href;
  return url;
}

export async function resolve(specifier, context, next) {
  if (specifier.startsWith("@/")) return next(withExt(new URL(specifier.slice(2), SRC).href), context);
  if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file:")) {
    return next(withExt(new URL(specifier, context.parentURL).href), context);
  }
  return next(specifier, context);
}
