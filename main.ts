// Texts From Your Future Self — round 3 entry.
// Writes one funny text message from the writer's future self to
// /output/entry.txt. The text is fixed and deterministic: every run
// writes the exact same bytes.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The chosen text (variant A): the future self gets exactly one text
// back and burns it on the lottery numbers — then the message itself
// runs out of characters mid-number. The cut-off IS the punchline.
const TEXT =
  "Hey, it's you from 2046. I only get ONE text back, so listen carefully: the winning lottery numbers are 4, 8, 15, 16, 23, 4";

// The gate refuses anything outside 1-200 characters or whitespace-only,
// so refuse to write a bad text loudly instead of submitting silently.
const chars = [...TEXT].length;
if (chars < 1 || chars > 200 || TEXT.trim().length === 0) {
  throw new Error(`entry text fails the gate: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
// The grader collects outputs as another user: leave the file readable.
chmodSync("/output/entry.txt", 0o644);
