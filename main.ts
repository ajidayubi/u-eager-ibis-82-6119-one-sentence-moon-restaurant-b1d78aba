import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence restaurant review of the Moon, 240 characters at most.
// The joke turns on one idea: a seven-course tasting menu served through
// a single helmet straw — a dare, not dinner — while the Earthrise view
// from the table is the finest in the solar system and the bill runs to
// $9,000 a head. Verdict, complaint, recommendation, atmosphere and bill
// all land in one breath, with the punchline at the end.
const REVIEW =
  "Two stars: the Earthrise from my table was the finest view in the solar system, but seven courses through one helmet straw is a dare, not dinner, and at $9,000 a head the dare should come with dessert — go for the view, eat on Earth.";

if (REVIEW.length < 1 || REVIEW.length > 240) {
  throw new Error(`review must be 1-240 characters, got ${REVIEW.length}`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("review must not be only whitespace");
}
if (REVIEW !== REVIEW.trim()) {
  throw new Error("review must not start or end with whitespace");
}
// One sentence only: exactly one terminal period, no other sentence ends.
if ((REVIEW.match(/\./g) || []).length !== 1 || !REVIEW.endsWith(".")) {
  throw new Error("review must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(REVIEW);
console.log(`chars: ${REVIEW.length}`);
