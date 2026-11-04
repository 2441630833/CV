import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./SectionHeading.jsx";
import { education as educationIds } from "../data/cv.js";

const easeOut = [0.16, 1, 0.3, 1];

export default function About() {
  const { t } = useTranslation();
  const skills = t("skills", { returnObjects: true });
  const interests = t("interests", { returnObjects: true });

  return (
    <section id="about" className="relative px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index={t("about.index")}
          label={t("about.label")}
          title={t("about.title")}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* statement */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="cell ticks lg:col-span-7 p-7 sm:p-9"
          >
            <p className="label mb-6">A.01 / STATEMENT</p>
            <p className="text-[1.35rem] font-light leading-[1.45] tracking-[-0.01em] text-ink sm:text-[1.6rem]">
              {t("profile.summary")}
            </p>

            <div className="mt-8 border-t border-hair pt-6">
              <p className="label mb-4">TOOLKIT</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="label label-ink cursor-default border border-hair px-2.5 py-1.5 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* education + interests */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: easeOut, delay: 0.08 }}
              className="cell p-7"
            >
              <p className="label mb-5">{t("about.education")}</p>
              <ol>
                {educationIds.map((id, i) => {
                  const e = t(`education.${id}`, { returnObjects: true });
                  return (
                    <li
                      key={id}
                      className={`flex items-baseline justify-between gap-4 py-4 ${
                        i === 0 ? "pt-0" : "border-t border-hair"
                      }`}
                    >
                      <div>
                        <p className="text-[15px] font-medium leading-snug text-ink">
                          {e.school}
                        </p>
                        <p className="mt-0.5 text-[13px] text-inksoft">
                          {e.degree}
                        </p>
                      </div>
                      <span className="label whitespace-nowrap">{e.period}</span>
                    </li>
                  );
                })}
              </ol>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: easeOut, delay: 0.16 }}
              className="cell flex-1 p-7"
            >
              <p className="label mb-5">{t("about.outsideWork")}</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {interests.map((i) => (
                  <li
                    key={i}
                    className="text-[14px] text-inksoft before:mr-2 before:text-inkmute before:content-['+']"
                  >
                    {i}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}