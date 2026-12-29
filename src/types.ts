export type Language = "en" | "fa";
export type Theme = "light" | "dark";
export type TranslationKey =
  keyof typeof import("./data/translations").translations.en;
