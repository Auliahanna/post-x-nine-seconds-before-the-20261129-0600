import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const post = readFileSync(join(botDir, "POST.json"));
const parsed = JSON.parse(post.toString("utf8")) as { url?: unknown };
if (
  typeof parsed.url !== "string" ||
  !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(parsed.url)
) {
  throw new Error("POST.json must name an X post address");
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POST.json"), post);
