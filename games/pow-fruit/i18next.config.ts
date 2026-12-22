import { defineConfig } from "i18next-cli";

/** i18next-cli: English keys, en is the primary language.
 *  npm run i18n:extract  - scan src for t("...") keys, update locales
 *  npm run i18n:status   - report missing translations
 *  Translation files are kept in the repo (no Locize). */
export default defineConfig({
  locales: ["en", "zh"],
  extract: {
    input: "src/**/*.{ts,tsx}",
    output: "src/locales/{{language}}.json",
    defaultNS: false,
    primaryLanguage: "en",
    functions: ["t", "tr", "*.t"],
    preservePatterns: ["praise", "signs", "props.*", "level.*", "site.*"],
  },
});
