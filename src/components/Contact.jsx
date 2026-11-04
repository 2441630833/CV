import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ArrowRight, Mail, Phone, MapPin, Rss } from "lucide-react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./SectionHeading.jsx";
import { profile } from "../data/cv.js";

const TOPIC_KEYS = ["job", "freelance", "collaboration", "hello"];

const easeOut = [0.16, 1, 0.3, 1];

export default function Contact() {
  const { t } = useTranslation();
  const [topics, setTopics] = useState([]);

  const toggle = (key) =>
    setTopics((prev) =>
      prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key]
    );

  const topicLabels = topics.map((key) => t(`contact.topics.${key}`));
  const joined = topicLabels.join(", ");

  const subject =
    topics.length > 0
      ? t("contact.mail.subject", { topics: joined })
      : t("contact.mail.subjectFallback");
  const body =
    topics.length > 0
      ? t("contact.mail.body", { topics: joined })
      : t("contact.mail.bodyFallback");

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  const channels = [
    {
      icon: Mail,
      label: t("contact.email"),
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: Phone,
      label: t("contact.phone"),
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    {
      icon: MapPin,
      label: t("contact.location"),
      value: t("profile.location"),
      href: null,
    },
    {
      icon: Rss,
      label: t("contact.blog"),
      value: profile.blogLabel,
      href: profile.blog,
    },
  ];

  return (
    <section id="contact" className="relative px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index={t("contact.index")}
          label={t("contact.label")}
          title={t("contact.title")}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* inquiry */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="cell ticks lg:col-span-7 p-7 sm:p-9"
          >
            <p className="label mb-5">C.01 / INQUIRY</p>
            <h3 className="text-2xl font-light tracking-[-0.01em] text-ink">
              {t("contact.heading")}
            </h3>
            <p className="mt-2 text-[14.5px] text-inksoft">
              {t("contact.selectHint")}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {TOPIC_KEYS.map((key) => {
                const active = topics.includes(key);
                return (
                  <motion.button
                    key={key}
                    type="button"
                    onClick={() => toggle(key)}
                    whileTap={{ scale: 0.97 }}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 border px-4 py-2.5 text-[13px] transition-colors duration-200 ${
                      active
                        ? "border-ink bg-ink text-paper"
                        : "border-hair text-ink hover:border-ink"
                    }`}
                  >
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: 14 }}
                          exit={{ opacity: 0, width: 0 }}
                          className="inline-flex overflow-hidden"
                        >
                          <Check size={14} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {t(`contact.topics.${key}`)}
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-8 border-t border-hair pt-5">
              <AnimatePresence mode="wait">
                {topics.length === 0 ? (
                  <motion.p
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="label italic"
                  >
                    {t("contact.placeholder")}
                  </motion.p>
                ) : (
                  <motion.div
                    key="banner"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
                  >
                    <p className="text-[14.5px] text-inksoft">
                      {t("contact.ready")}{" "}
                      <span className="font-medium text-ink">{joined}</span>
                    </p>
                    <a
                      href={mailto}
                      className="row-link inline-flex items-center gap-2 self-start border border-ink bg-ink px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-paper sm:self-auto"
                    >
                      {t("contact.letsGo")} <ArrowRight size={13} />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* direct channels */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.1 }}
            className="cell lg:col-span-5"
          >
            <p className="label border-b border-hair px-6 py-4">
              {t("contact.directChannels")}
            </p>
            <ul>
              {channels.map((c) => {
                const Icon = c.icon;
                const row = (
                  <>
                    <Icon size={14} className="shrink-0 opacity-70" />
                    <span className="label cell-mute w-20 shrink-0">{c.label}</span>
                    <span className="break-all text-[13.5px]">{c.value}</span>
                  </>
                );
                return (
                  <li key={c.label} className="border-b border-hair last:border-b-0">
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="row-link flex items-center gap-4 px-6 py-4 text-ink"
                      >
                        {row}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 px-6 py-4 text-ink">
                        {row}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}