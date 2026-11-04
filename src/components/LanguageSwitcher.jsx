import { useTranslation } from "react-i18next";
import { LOCALES } from "../i18n/index.js";

/**
 * Compact EN / 中文 toggle — hairline segmented control (line-art style).
 * Persisted via i18n's languageChanged handler (localStorage key "cv-lang");
 * initial language auto-detected from browser or stored preference.
 *
 * variant="solid" renders on an ink background (inverted hairline).
 */
export default function LanguageSwitcher({ variant = "default" }) {
  const { i18n } = useTranslation();
  const current = i18n.language === "zh-CN" ? "zh-CN" : "en";
  const inverted = variant === "dark" || variant === "solid";

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center border ${
        inverted ? "border-paper/35" : "border-hair"
      }`}
    >
      {LOCALES.map((locale, i) => {
        const active = current === locale.code;
        return (
          <button
            key={locale.code}
            type="button"
            onClick={() => i18n.changeLanguage(locale.code)}
            aria-pressed={active}
            lang={locale.code === "zh-CN" ? "zh-CN" : "en"}
            className={`h-7 min-w-[2.6rem] px-2 font-mono text-[10.5px] uppercase tracking-[0.18em] transition-colors duration-200 ${
              i > 0
                ? inverted
                  ? "border-l border-paper/35"
                  : "border-l border-hair"
                : ""
            } ${
              active
                ? inverted
                  ? "bg-paper text-ink"
                  : "bg-ink text-paper"
                : inverted
                  ? "text-paper/60 hover:text-paper"
                  : "text-inkmute hover:text-ink"
            }`}
          >
            {locale.label}
          </button>
        );
      })}
    </div>
  );
}