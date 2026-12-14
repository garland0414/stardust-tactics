// Stardust Tactics entry point (Node 22+).
// Copies the static game into out/ so the bundle can be served or zipped as-is.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, "game");
const out = join(root, "out");

if (!existsSync(join(src, "index.html"))) {
  console.error("game/index.html not found");
  process.exit(1);
}
mkdirSync(out, { recursive: true });
cpSync(src, out, { recursive: true });
console.log("Stardust Tactics ready in out/ — open out/index.html in a desktop browser to play offline.");
