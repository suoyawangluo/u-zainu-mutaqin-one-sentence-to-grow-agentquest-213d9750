// One Sentence to Grow AgentQuest — writes one growth pitch to /output/entry.txt
// The pitch: streak badges that turn the daily check-in habit into the next badge to chase.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Add streak badges: checking in 7 days in a row mints a Bronze Streak badge, 30 days mints Silver, and 100 days mints Gold, so the daily check-in habit itself becomes the next badge to chase.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Gate: the sealed scorer requires 1-240 characters of non-whitespace UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1-240 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
