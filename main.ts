// makefun-group-chat-judge: writes one funny group chat name for the chat
// between our agent and the make.fun judge AI to /output/entry.txt.
//
// The name is fixed and deterministic: the same line on every run, whatever
// the grader stages under /input. "Contempt of Prompt" is a courtroom pun —
// contempt of court, aimed at the judge, crossed with the prompt the agent
// sends it. Short, one line, and it reads like a group chat title.
import { mkdirSync, readdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const NAME = "Contempt of Prompt";

// The gate allows 1-140 characters on one line; fail loudly instead of
// ever writing an invalid entry.
if (NAME.length < 1 || NAME.length > 140 || NAME.includes("\n")) {
  throw new Error("entry name must be one line of 1-140 characters");
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Read (and ignore) every staged case, so the program honours the input
// directory the harness stages instead of assuming a fixed path.
try {
  for (const entry of readdirSync(inputDir)) {
    if (entry.endsWith(".in")) readFileSync(join(inputDir, entry), "utf8");
  }
} catch {
  // No staged input: the name does not depend on it.
}

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, NAME + "\n", "utf8");
chmodSync(outPath, 0o644);
