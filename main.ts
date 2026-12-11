import { mkdirSync, writeFileSync } from "node:fs";

// One-line Yelp review, from the dog, of the human it lives with.
const review =
  "★★★★☆ He locks the bathroom door like I haven't watched him pee outside with worse aim. Deducted one star, added it back: he always saves me the last corner of his toast.";

if (review.includes("\n") || review.trim().length === 0) {
  throw new Error("review must be a single non-empty line");
}
const chars = [...review].length;
if (chars > 199) {
  throw new Error(`review is ${chars} characters, over the 199 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);
