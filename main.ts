// AETHER TIDE — entry point (Node >= 22.18, runs TypeScript directly).
// Usage:
//   node main.ts            verify the bundle and print how to play
//   node main.ts --serve    serve game/ at http://127.0.0.1:8137
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const gameFile = join(root, "game", "index.html");

if (!existsSync(gameFile)) {
  console.error("missing game/index.html");
  process.exit(1);
}
const html = readFileSync(gameFile, "utf8");
if (/https?:\/\//.test(html)) {
  console.error("game/index.html must be fully offline, but it references a network URL");
  process.exit(1);
}
console.log("AETHER TIDE bundle OK:", html.length, "bytes, fully offline.");

if (process.argv.includes("--serve")) {
  const server = createServer((_req, res) => {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(html);
  });
  server.listen(8137, "127.0.0.1", () =>
    console.log("Play at http://127.0.0.1:8137  (Ctrl+C to stop)"));
} else {
  console.log("Play: open game/index.html in a desktop browser, or run: node main.ts --serve");
}
