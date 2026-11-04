import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import { profile } from "./data/cv.js";

export default function App() {
  const { t, i18n } = useTranslation();

  // Keep document title / description in sync with the active language.
  useEffect(() => {
    document.title = t("meta.title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));
  }, [i18n.language, t]);

  return (
    <div className="relative min-h-screen bg-paper font-sans text-ink antialiased selection:bg-ink selection:text-paper">
      {/* blueprint hairline grid */}
      <div
        className="blueprint pointer-events-none fixed inset-0 z-0 opacity-70"
        aria-hidden="true"
      />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-hair bg-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-16">
          <div className="flex items-baseline gap-3">
            <span className="text-base font-medium tracking-tight">
              {profile.name}
            </span>
            <span className="label">©{new Date().getFullYear()}</span>
          </div>

          <p className="label max-w-md leading-relaxed">
            {t("footer.rights", {
              year: new Date().getFullYear(),
              name: profile.name,
              role: t("profile.role"),
              location: t("profile.location"),
            })}
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="ul-draw label label-ink self-start md:self-auto"
          >
            {profile.email}
          </a>
        </div>
        <div className="border-t border-hair">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 sm:px-10 lg:px-16">
            <span className="label">LINEWORK / PORTFOLIO</span>
            <a href="#top" className="label ul-draw">
              {t("hero.discover")} ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}