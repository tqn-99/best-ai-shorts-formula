import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An AI Shorts formula (280 characters, max 280) applied beat by beat to
// one example Short ("I let AI trade $100 for 30 days"). Hook lock for
// the first 2 seconds (chart crashing, "Day 29 broke me", open loop),
// caption system (word-by-word, bold white center, numbers yellow),
// retention beat map (0s hook, 15s first loss, 30s recovery, 45s final
// balance, 55s CTA), and tool chain (CapCut, ElevenLabs, Runway). No
// links, no wallet addresses.
const SENTENCE =
  "Short: 'I let AI trade $100 for 30 days.' 0-2s hook: chart crashing + 'Day 29 broke me' + loop 'did it survive?' Captions: word-by-word, bold white center, numbers yellow. Beats: 0s hook, 15s first loss, 30s recovery, 45s final balance, 55s CTA. Tools: CapCut, ElevenLabs, Runway.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 280
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 280 || SENTENCE.trim().length === 0) {
  throw new Error(`Formula is ${SENTENCE.length} characters; gate requires 1 to 280.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
