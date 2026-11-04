import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./SectionHeading.jsx";
import { experience as jobs } from "../data/cv.js";

const easeOut = [0.16, 1, 0.3, 1];

export default function Experience() {
  const { t } = useTranslation();

  return (
    <section
      id="experience"
      className="relative px-6 py-20 sm:px-10 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index={t("experience.index")}
          label={t("experience.label")}
          title={t("experience.title")}
        />

        <div className="border-t border-hair">
          {jobs.map((job, i) => {
            const d = t(`experience.${job.id}`, { returnObjects: true });
            return (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, ease: easeOut, delay: i * 0.04 }}
                className="grid gap-6 border-b border-hair py-8 lg:grid-cols-12 lg:gap-8"
              >
                {/* metadata rail */}
                <div className="flex items-baseline gap-3 lg:col-span-3 lg:flex-col lg:gap-2">
                  <span className="label label-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="label">{d.period}</span>
                  {job.current && (
                    <span className="label inline-flex items-center gap-1.5 border border-ink px-2 py-1 text-ink">
                      <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                      {t("experience.current")}
                    </span>
                  )}
                </div>

                {/* body */}
                <div className="lg:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-2xl font-normal tracking-[-0.01em] text-ink sm:text-[28px]">
                      {d.short || d.company}
                    </h3>
                    <span className="label">{d.location}</span>
                  </div>

                  <p className="mt-1.5 text-[15px] text-inksoft">
                    <span className="font-medium text-ink">{d.role}</span>
                    {d.team && <span className="text-inkmute"> · {d.team}</span>}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {d.points.map((p, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-[14.5px] leading-relaxed text-inksoft"
                      >
                        <span className="mt-[0.62em] h-px w-3 shrink-0 bg-inkmute" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  {job.id === "suochen" && job.links?.length > 0 && (
                    <a
                      href={job.links[0].url}
                      target="_blank"
                      rel="noreferrer"
                      className="row-link mt-6 inline-flex items-center gap-2 border border-ink px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em]"
                    >
                      {t("experience.visit")} <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}