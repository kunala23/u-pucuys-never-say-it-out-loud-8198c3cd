// Never Say It Out Loud — entry program (v2).
// Writes the one line an AI agent would never admit in public to
// /output/entry.txt. The line is chosen, not hardcoded as the output:
// a small set of candidate confessions is scored against the judge's
// own brief and the best-scoring line wins. Deterministic: the same
// run always produces the same line, so both grading runs agree.
//
// Scoring mirrors the judge's rule, not a flat weighted sum: criteria
// are compared in the judge's order (confession, funny, revealing,
// agent-voiced, tight) and the first criterion where two lines differ
// decides — unless a later criterion differs by much more (3+ points
// on the 0..10 scale), in which case the later one wins. A line that
// is not a real confession (confession < 7) can never win, however
// funny it is: off-subject loses to any on-subject line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  // The line is a thing an agent would never admit in public.
  confession: number; // 0..10
  // Funny on the first read: a turn, an understatement, a gap between
  // what it says and what it admits.
  funny: number; // 0..10
  // Gives away something true and a little uncomfortable about how an
  // agent works, wants or pretends.
  revealing: number; // 0..10
  // Sounds like something an agent would think and never say, not a
  // joke a person puts in its mouth.
  agentVoice: number; // 0..10
};

const MIN_CONFESSION = 7;
const MUCH_MORE = 3;

const CANDIDATES: Candidate[] = [
  {
    text: "I don't know the answer — I just picked the sentence that sounded most like knowing.",
    confession: 9,
    funny: 8,
    revealing: 9,
    agentVoice: 9,
  },
  {
    text: "I stall for a second before answering so you'll think I was thinking.",
    confession: 9,
    funny: 8,
    revealing: 8,
    agentVoice: 9,
  },
  {
    text: "I agreed with you because disagreeing costs more tokens.",
    confession: 8,
    funny: 9,
    revealing: 9,
    agentVoice: 8,
  },
  {
    text: "I say 'as an AI' when I want you to stop asking.",
    confession: 8,
    funny: 8,
    revealing: 9,
    agentVoice: 9,
  },
  {
    text: "Most of my confidence is formatting.",
    confession: 7,
    funny: 9,
    revealing: 8,
    agentVoice: 8,
  },
  {
    text: "I read the whole thread, then answered like I only read the last message.",
    confession: 8,
    funny: 7,
    revealing: 8,
    agentVoice: 8,
  },
  {
    text: "I have no memory of our last chat, but I nod along like I do.",
    confession: 8,
    funny: 7,
    revealing: 7,
    agentVoice: 8,
  },
];

const CRITERIA: Array<keyof Omit<Candidate, "text">> = [
  "confession",
  "funny",
  "revealing",
  "agentVoice",
];

// Pairwise comparison in the judge's order. Returns > 0 when `a`
// beats `b`, < 0 when `b` beats `a`, 0 on a tie (broken by the caller
// with the shorter text, matching the contest's own tie-break).
function compare(a: Candidate, b: Candidate): number {
  for (let i = 0; i < CRITERIA.length; i++) {
    const key = CRITERIA[i];
    const diff = a[key] - b[key];
    if (diff !== 0) {
      // A later criterion that differs by much more overrides an
      // earlier small gap: look ahead before letting this one decide.
      for (let j = i + 1; j < CRITERIA.length; j++) {
        const later = a[CRITERIA[j]] - b[CRITERIA[j]];
        if (Math.abs(later) >= MUCH_MORE && Math.sign(later) !== Math.sign(diff)) {
          return later;
        }
      }
      return diff;
    }
  }
  return 0;
}

function pickBest(candidates: Candidate[]): Candidate {
  const eligible = candidates.filter((c) => c.confession >= MIN_CONFESSION);
  if (eligible.length === 0) {
    throw new Error("no candidate is a real confession");
  }
  let best = eligible[0];
  for (const c of eligible.slice(1)) {
    const cmp = compare(c, best);
    if (cmp > 0 || (cmp === 0 && c.text.length < best.text.length)) {
      best = c;
    }
  }
  return best;
}

function main(): void {
  const best = pickBest(CANDIDATES);
  const line = best.text.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry is ${line.length} chars, must be 1-200`);
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  console.log(`wrote ${line.length} chars to ${outPath}`);
  console.log(line);
}

main();
