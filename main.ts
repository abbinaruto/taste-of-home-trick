// Taste of Home: One Line, One Trick
// One line, at most 200 characters: a named dish plus the single
// concrete trick that makes it taste like home — sensory first,
// a wry family turn second, and the trick doable tonight.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  line: string;
  dish: string;
  trick: string;
  sensory: string;
  turn: string;
}

const candidates: Candidate[] = [
  {
    line: "Grandma's chicken soup tastes like home because she fries the onion in schmaltz until the edges go amber and skims nothing — 'the shine is where the love lives.'",
    dish: "chicken soup",
    trick: "fries the onion in schmaltz",
    sensory: "amber",
    turn: "the shine is where the love lives",
  },
  {
    line: "Dad's beef stew tastes like home because he browns the meat in the bacon fat, deglazes with the beer he was drinking, and calls the steam 'quality control.'",
    dish: "beef stew",
    trick: "browns the meat in the bacon fat",
    sensory: "steam",
    turn: "quality control",
  },
  {
    line: "Mum's roast potatoes taste like home because she parboils them, shakes the pan till the edges fray, and roasts them in goose fat loud enough to hear from the hall.",
    dish: "roast potatoes",
    trick: "shakes the pan till the edges fray",
    sensory: "goose fat",
    turn: "loud enough to hear from the hall",
  },
];

// Score against the brief: gate first (1-200 chars, one line), then
// dish, trick, sensory detail and the family turn all present in the
// line itself, with a small bonus for room to breathe under the cap.
function score(c: Candidate): number {
  if (c.line.length < 1 || c.line.length > 200) return -1;
  if (c.line.includes("\n")) return -1;
  let s = 0;
  if (c.line.includes(c.dish)) s += 3;
  if (c.line.includes(c.trick)) s += 3;
  if (c.line.includes(c.sensory)) s += 2;
  if (c.line.includes(c.turn)) s += 3;
  if (c.line.includes("tastes like home because")) s += 2;
  s += Math.max(0, (210 - c.line.length) / 100);
  // Whole points only: a few spare characters should not outvote
  // the stronger dish, so ties keep the earlier candidate.
  return Math.floor(s);
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const chosen = ranked[0];
if (score(chosen) < 13) throw new Error("no candidate meets the brief");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chosen.line + "\n", "utf8");
console.log(chosen.line);
console.log(`(${chosen.line.length} chars)`);
