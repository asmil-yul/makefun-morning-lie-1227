// One Sentence: The Lie You Tell Yourself Every Morning — at
// most 240 characters, exactly one sentence, a small everyday
// morning lie. The judge wants a specific detail a stranger
// recognises from their own life and a human voice, not a
// motivational slogan in disguise.
//
// Variants weighed:
// 1. The sentence below: the gym bag by the door "since Tuesday"
//    is the concrete evidence against the lie, and the bag
//    silently judging turns self-deception into a scene anyone
//    who has ever owned workout clothes recognises.
// 2. "Every morning I swear I'll get up on the first alarm and
//    become a person who owns matching socks, right before
//    snoozing twice in yesterday's T-shirt." — vivid, but the
//    snooze lie is the most entered version of this prompt.
// 3. "I tell myself one coffee will make me a morning person,
//    then drink it in bed bargaining with an alarm I already
//    snoozed three times." — recognisable, slightly crowded.
// 4. "I'll just check the weather, I say, before losing forty
//    minutes to my phone in the dark." — true for many, but the
//    phone-scroll lie is generic without a sharper detail.
// 5. "Today is the day I become productive and turn my life
//    around." — exactly the slogan voice the brief warns
//    against; no specific detail at all.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Every morning I tell myself the gym bag by the door means I'm definitely going after work, as if it hasn't sat there since Tuesday silently judging my life choices.";
const LIMIT = 240;

// The gate: one line of 1 to 240 characters, not only whitespace,
// and a single sentence (one full stop, at the end).
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > LIMIT) {
    throw new Error(`entry is ${entry.length} chars; the limit is ${LIMIT}`);
  }
  const stops = entry.split(".").length - 1;
  if (stops !== 1 || !entry.endsWith(".")) {
    throw new Error("entry must be a single sentence ending in a full stop");
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} of ${LIMIT} chars, gym bag still judging quietly)`);
