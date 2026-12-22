import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import zh from "./locales/zh.json";

/** Internationalization (i18next).
 *  - English keys only, e.g. t("home.start"), t("game.mash")
 *  - Default language: English on every platform
 *    (override per build with VITE_DEFAULT_LANG in .env.<platform>)
 *  - Chinese supported; switch via home-screen toggle, ?lang=zh,
 *    saved preference, or platform-reported language (YouTube).
 *  - Extract/sync keys with: npm run i18n:extract / i18n:status
 *    (i18next-cli, config in i18next.config.ts) */
export type Lang = "en" | "zh";

/** Playgama rule 3.4.2: language comes ONLY from the Bridge — no
 *  localStorage, no ?lang query, no browser/OS detection. */
const IS_PLAYGRAMA = import.meta.env.VITE_PLATFORM === "playgama";

function initialLang(): { lang: Lang; explicit: boolean } {
  if (typeof window === "undefined") return { lang: "en", explicit: false };
  if (IS_PLAYGRAMA) return { lang: "en", explicit: false };
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "zh") return { lang: q, explicit: true };
    let saved: string | null = null;
  try { saved = localStorage.getItem("powFruitLang"); } catch { /* WeChat/file:// may block storage */ }
    if (saved === "en" || saved === "zh") return { lang: saved, explicit: true };
  } catch { /* storage unavailable on some mini-game hosts */ }
  const fromEnv = import.meta.env.VITE_DEFAULT_LANG as string | undefined;
  return { lang: fromEnv === "zh" ? "zh" : "en", explicit: false };
}

const init = initialLang();
let explicit = init.explicit;

void i18next.use(initReactI18next).init({
  resources: { en: { translation: en }, zh: { translation: zh } },
  lng: init.lang,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});
if (typeof document !== "undefined") document.documentElement.lang = init.lang === "en" ? "en" : "zh-CN";

export const getLang = (): Lang => (i18next.language === "zh" ? "zh" : "en");

export function setLang(lang: Lang, userChoice = true) {
  if (userChoice) explicit = true;
  void i18next.changeLanguage(lang);
  if (typeof document !== "undefined") document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  if (userChoice && !import.meta.env.VITE_PLATFORM && !IS_PLAYGRAMA) {
    try { localStorage.setItem("powFruitLang", lang); } catch { /* ignore */ }
  }
}

/** Platform-reported language (YouTube getLanguage). Never overrides an
 *  explicit ?lang= / saved / toggled choice. */
export function applyPlatformLanguage(tag: string) {
  if (explicit) return;
  setLang(/^zh/i.test(tag) ? "zh" : "en", false);
}

export default i18next;
