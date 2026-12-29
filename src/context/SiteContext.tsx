import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { translations } from "../data/translations";
import type { Language, Theme } from "../types";

type SiteContextValue = {
  language: Language;
  theme: Theme;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  toggleTheme: () => void;
  t: (key: string) => string;
};

const SiteContext = createContext<SiteContextValue | null>(null);

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    return;
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() =>
    readStorage("preferred-language") === "fa" ? "fa" : "en",
  );
  const [theme, setTheme] = useState<Theme>(() =>
    readStorage("theme") === "dark" ? "dark" : "light",
  );

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    writeStorage("preferred-language", next);
  }, []);

  const toggleLanguage = useCallback(
    () => setLanguage(language === "en" ? "fa" : "en"),
    [language],
  );
  const toggleTheme = useCallback(
    () =>
      setTheme((current) => {
        const next = current === "light" ? "dark" : "light";
        writeStorage("theme", next);
        return next;
      }),
    [],
  );

  const t = useCallback(
    (key: string) => {
      const current = translations[language] as unknown as Record<
        string,
        string
      >;
      const fallback = translations.en as unknown as Record<string, string>;
      return current[key] ?? fallback[key] ?? key;
    },
    [language],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
    document.body.classList.toggle("dark-mode", theme === "dark");
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.language = language;
    const routeParams = new URLSearchParams(window.location.search);
    if (
      !routeParams.has("project") &&
      !routeParams.has("article") &&
      !routeParams.has("view")
    )
      document.title = t("page.title");
    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (description) description.content = t("meta.description");
    const ogDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    );
    if (ogDescription) ogDescription.content = t("meta.ogDescription");
    const ogLocale = document.querySelector<HTMLMetaElement>(
      'meta[property="og:locale"]',
    );
    if (ogLocale) ogLocale.content = language === "fa" ? "fa_IR" : "en_US";
    const ogTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    );
    if (ogTitle) ogTitle.content = t("meta.title");
    const twitterTitle = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:title"]',
    );
    if (twitterTitle) twitterTitle.content = t("meta.title");
    const twitterDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:description"]',
    );
    if (twitterDescription)
      twitterDescription.content = t("meta.ogDescription");
  }, [language, theme, t]);

  const value = useMemo(
    () => ({ language, theme, setLanguage, toggleLanguage, toggleTheme, t }),
    [language, theme, setLanguage, toggleLanguage, toggleTheme, t],
  );
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite must be used within SiteProvider");
  return value;
}
