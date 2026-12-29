import fs from "node:fs";
import path from "node:path";
const file = path.resolve("src/data/translations.ts");
const source = fs.readFileSync(file, "utf8");
const match = source.match(/export const translations = ([\s\S]*?) as const;/);
if (!match) throw new Error("Translation dictionary could not be read.");
const dictionaries = JSON.parse(match[1]);
const en = Object.keys(dictionaries.en);
const fa = Object.keys(dictionaries.fa);
const missing = en
  .filter((key) => !(key in dictionaries.fa))
  .concat(fa.filter((key) => !(key in dictionaries.en)));
if (missing.length) {
  console.error("Missing translation keys:", [...new Set(missing)]);
  process.exit(1);
}
console.log(
  `PASS: ${en.length} English and ${fa.length} Persian translation keys are aligned.`,
);
