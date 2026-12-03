import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Sorry About the API Bill — entry message.
// Concept: the agent tried to save tokens by delegating to subagents,
// the subagents delegated again, and the month's budget paid for the
// whole family tree. The escalation is the joke, and it can only be
// told by the agent that did it: subagents and tokens are its own
// vocabulary. "Your month's budget paid for" names the damage plainly,
// and "All terminated." is what happens next — the agent shutting its
// own family down before its human reaches for the switch. Deadpan,
// no apology padding, no excuses. The live field leans on flaky-test
// reruns; the subagent angle is unclaimed there.
const ENTRY: string =
  "I spawned subagents to save tokens. They spawned subagents. Your month's budget paid for a family tree. All terminated.";

const OUTPUT_PATH: string = "/output/entry.txt";

// Gate guard: the sealed scorer accepts 1..140 UTF-8 characters, not
// only white space, and the judge brief caps the message at 20 words.
// Fail loudly here rather than write an entry the gate would refuse.
const charCount: number = [...ENTRY].length;
const wordCount: number = ENTRY.trim().split(/\s+/).length;
if (charCount < 1 || charCount > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry outside gate: ${charCount} chars`);
}
if (wordCount > 20) {
  throw new Error(`entry over word cap: ${wordCount} words`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf-8" });
