import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useTypewriter } from "../hooks/useTypewriter.js";
import { profile } from "../data/cv.js";

const easeOut = [0.16, 1, 0.3, 1];

/* Pure line-art schematic — no fills, no gradients. */
function Schematic() {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.85"
      className="animate-drift h-auto w-full text-ink"
      aria-hidden="true"
    >
      {/* outer frame with ticks */}
      <rect x="0.5" y="0.5" width="419" height="419" strokeOpacity="0.35" />
      {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((p) => (
        <g key={p} strokeOpacity="0.25">
          <line x1={p} y1="0" x2={p} y2="6" />
          <line x1={p} y1="414" x2={p} y2="420" />
          <line x1="0" y1={p} x2="6" y2={p} />
          <line x1="414" y1={p} x2="420" y2={p} />
        </g>
      ))}

      {/* axis crosshair */}
      <g strokeOpacity="0.3">
        <line x1="210" y1="34" x2="210" y2="386" strokeDasharray="4 6" />
        <line x1="34" y1="210" x2="386" y2="210" strokeDasharray="4 6" />
      </g>

      {/* concentric orbits */}
      <circle cx="210" cy="210" r="148" strokeOpacity="0.28" />
      <circle cx="210" cy="210" r="112" />
      <circle cx="210" cy="210" r="74" strokeDasharray="3 5" />
      <circle cx="210" cy="210" r="38" />
      <circle cx="210" cy="210" r="2" fill="currentColor" stroke="none" />

      {/* orbit nodes */}
      <g>
        <circle cx="210" cy="98" r="3.5" fill="currentColor" stroke="none" />
        <circle cx="322" cy="210" r="3.5" fill="currentColor" stroke="none" />
        <circle cx="210" cy="322" r="3.5" fill="currentColor" stroke="none" />
        <circle cx="98" cy="210" r="3.5" fill="currentColor" stroke="none" />
      </g>

      {/* tangential construction lines */}
      <g strokeOpacity="0.45">
        <line x1="210" y1="98" x2="322" y2="210" />
        <line x1="322" y1="210" x2="210" y2="322" />
        <line x1="210" y1="322" x2="98" y2="210" />
        <line x1="98" y1="210" x2="210" y2="98" />
      </g>

      {/* corner brackets */}
      <g strokeWidth="1.4">
        <path d="M22 56V22h34" />
        <path d="M398 56V22h-34" />
        <path d="M22 364v34h34" />
        <path d="M398 364v34h-34" />
      </g>

      {/* technical annotations */}
      <g
        stroke="none"
        fill="currentColor"
        fontSize="7.5"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.2"
      >
        <text x="26" y="80" fillOpacity="0.5">
          FIG. 01
        </text>
        <text x="26" y="92" fillOpacity="0.32">
          WORLD MODEL
        </text>
        <text x="300" y="352" fillOpacity="0.5">
          LATENT
        </text>
        <text x="300" y="364" fillOpacity="0.32">
          SAMPLING
        </text>
      </g>

      {/* small solid square marker */}
      <rect x="204" y="302" width="12" height="12" strokeOpacity="0.6" />
      <rect x="207.5" y="305.5" width="5" height="5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Hero() {
  const { t } = useTranslation();
  const headline = t("hero.headline");
  const stats = t("stats", { returnObjects: true });
  const { displayed, done } = useTypewriter(headline, 30, 500);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center px-6 pb-20 pt-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* top meta line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-hair pb-4"
        >
          <span className="label">01 — PORTFOLIO / 2026</span>
          <span className="label inline-flex items-center gap-1.5">
            <MapPin size={11} />
            {t("profile.location")}
          </span>
        </motion.div>

        <div className="grid items-center gap-12 pt-12 lg:grid-cols-12 lg:gap-8">
          {/* left: type */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeOut, delay: 0.1 }}
              className="label mb-6"
            >
              {profile.name} · {t("profile.role")}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.18 }}
              className="whitespace-pre-wrap text-[clamp(2.4rem,6.2vw,4.6rem)] font-light leading-[1.06] tracking-[-0.02em] text-ink"
            >
              {displayed}
              {!done && (
                <span className="ml-1 inline-block h-[0.86em] w-[2px] translate-y-[0.06em] bg-ink align-middle animate-blink" />
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.4 }}
              className="mt-8 max-w-xl text-base leading-relaxed text-inksoft sm:text-[17px]"
            >
              {t("hero.lede", { name: profile.name })}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.52 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="row-link inline-flex items-center gap-2.5 border border-ink bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-paper"
              >
                {t("hero.ctaWork")}
                <ArrowUpRight size={14} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 border border-hair px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink"
              >
                {t("hero.ctaTouch")}
              </a>
            </motion.div>
          </div>

          {/* right: line art */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: easeOut, delay: 0.3 }}
            className="mx-auto hidden w-full max-w-[360px] lg:col-span-5 lg:block"
          >
            <Schematic />
          </motion.div>
        </div>

        {/* stats as a hairline table */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.7 }}
          className="mt-16 grid grid-cols-2 border-t border-hair sm:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-1.5 py-5 sm:py-6 ${
                i > 0 ? "sm:border-l sm:border-hair sm:pl-5" : ""
              } ${i % 2 === 1 ? "border-l border-hair pl-5" : ""} ${
                i > 1 ? "border-t border-hair sm:border-t-0" : ""
              }`}
            >
              <dd className="text-2xl font-light tracking-tight text-ink">
                {s.value}
              </dd>
              <dt className="label leading-relaxed">{s.label}</dt>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* scroll cue */}
      <a
        href="#about"
        className="mx-auto mt-12 inline-flex w-full max-w-6xl items-center gap-3 text-inkmute transition-colors hover:text-ink"
      >
        <ArrowDown size={13} />
        <span className="label">{t("hero.discover")}</span>
        <span className="h-px flex-1 bg-hair" />
      </a>
    </section>
  );
}