import { cp, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const webRoot = resolve(projectRoot, "www");
const webFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "manifest.json",
  "sw.js",
  "404.html",
  "assets",
];

await mkdir(webRoot, { recursive: true });
for (const file of webFiles) {
  await cp(resolve(projectRoot, file), resolve(webRoot, file), { recursive: true });
}
console.log(`Capacitor web assets prepared in ${webRoot}`);
