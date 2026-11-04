import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { navSections } from "../data/cv.js";
import LanguageSwitcher from "./LanguageSwitcher.jsx";

const sectionIds = navSections.map((l) => l.href.slice(1));

function useScrollSpy() {
  const [active, setActive] = useState(navSections[0].href);

  const compute = useCallback(() => {
    const offset = 120;
    let current = navSections[0].href;
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.getBoundingClientRect().top - offset <= 0) current = "#" + id;
    }
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
    ) {
      current = navSections[navSections.length - 1].href;
    }
    setActive(current);
  }, []);

  useEffect(() => {
    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [compute]);

  return active;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy();
  const { t } = useTranslation();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-hair bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6 sm:px-10 lg:px-16">
          {/* wordmark */}
          <a
            href="#top"
            className="group flex items-baseline gap-2.5 text-ink"
            aria-label={t("meta.title")}
          >
            <span className="text-[15px] font-medium tracking-tight">
              LONGZE
            </span>
            <span className="label hidden sm:inline">/ AI DEV</span>
          </a>

          {/* desktop nav */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {navSections.map((link, i) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  data-active={isActive}
                  className={`ul-draw label label-ink relative transition-colors ${
                    isActive ? "" : "!text-inkmute hover:!text-ink"
                  }`}
                >
                  <span className="mr-1.5 opacity-50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {t(`nav.${link.id}`)}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <a
              href="#contact"
              className="row-link hidden items-center gap-2 border border-ink px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] sm:inline-flex"
            >
              {t("nav.getInTouch")}
            </a>

            {/* mobile trigger */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={t("nav.toggleMenu")}
              aria-expanded={open}
              className="flex h-9 w-9 flex-col items-center justify-center gap-[4px] border border-hair md:hidden"
            >
              <span
                className={`block h-px w-4 bg-ink transition-transform duration-300 ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-4 bg-ink transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px w-4 bg-ink transition-transform duration-300 ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* mobile panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-14 z-40 border-b border-hair bg-paper md:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {navSections.map((link, i) => {
                const isActive = active === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className="flex items-baseline justify-between border-b border-hair px-6 py-4 text-2xl font-light"
                  >
                    <span className={isActive ? "text-ink" : "text-inksoft"}>
                      {t(`nav.${link.id}`)}
                    </span>
                    <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="bg-ink px-6 py-4 text-sm uppercase tracking-[0.18em] text-paper"
              >
                {t("nav.getInTouch")} →
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}