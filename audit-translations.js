"use strict";

const fs = require("node:fs");
const path = require("node:path");

const htmlPath = path.join(__dirname, "index.html");
const translationPath = path.join(__dirname, "js", "translations.js");

if (!fs.existsSync(htmlPath) || !fs.existsSync(translationPath)) {
  console.error("Could not find index.html or js/translations.js.");
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, "utf8");
const source = fs.readFileSync(translationPath, "utf8");

const englishMatch = source.match(
  /\ben\s*:\s*\{([\s\S]*?)\n\s*\},\s*\n\s*fa\s*:/,
);

const persianMatch = source.match(/\bfa\s*:\s*\{([\s\S]*?)\n\s*\},\s*\n\s*\};/);

if (!englishMatch || !persianMatch) {
  console.error("Could not identify English and Persian dictionaries.");
  process.exit(1);
}

function extractKeys(section) {
  return new Set(
    [...section.matchAll(/^\s*"([^"]+)"\s*:/gm)].map((match) => match[1]),
  );
}

const englishKeys = extractKeys(englishMatch[1]);
const persianKeys = extractKeys(persianMatch[1]);

const requiredKeys = new Set();

const attributePattern =
  /\b(data-i18n(?:-content|-title|-aria)?)\s*=\s*(["'])(.*?)\2/g;

for (const match of html.matchAll(attributePattern)) {
  requiredKeys.add(match[3]);
}

const missingEnglish = [...requiredKeys].filter((key) => !englishKeys.has(key));

const missingPersian = [...requiredKeys].filter((key) => !persianKeys.has(key));

const unusedEnglish = [...englishKeys].filter((key) => !requiredKeys.has(key));

const unusedPersian = [...persianKeys].filter((key) => !requiredKeys.has(key));

const scriptSources = [
  ...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi),
].map((match) => match[1]);

const translationIndex = scriptSources.findIndex((src) =>
  src.includes("translations.js"),
);

const mainScriptIndex = scriptSources.findIndex((src) =>
  src.includes("script.js"),
);

const loadingOrderCorrect =
  translationIndex !== -1 &&
  mainScriptIndex !== -1 &&
  translationIndex < mainScriptIndex;

console.log("\n===== TRANSLATION AUDIT =====\n");

console.log("HTML translation keys:", requiredKeys.size);
console.log("English dictionary keys:", englishKeys.size);
console.log("Persian dictionary keys:", persianKeys.size);

console.log("\nMissing English translations:");
console.table(missingEnglish.map((key) => ({ key })));

console.log("Missing Persian translations:");
console.table(missingPersian.map((key) => ({ key })));

console.log("Unused English translations:");
console.table(unusedEnglish.map((key) => ({ key })));

console.log("Unused Persian translations:");
console.table(unusedPersian.map((key) => ({ key })));

console.log("\nScript loading order:", loadingOrderCorrect ? "OK" : "CHECK");

const passed =
  missingEnglish.length === 0 &&
  missingPersian.length === 0 &&
  loadingOrderCorrect;

console.log(
  passed
    ? "\nPASS: Translation key audit completed successfully."
    : "\nFAIL: Some issues need to be reviewed.",
);
