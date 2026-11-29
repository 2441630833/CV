import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./SectionHeading.jsx";
import { projects as projectList } from "../data/cv.js";

const easeOut = [0.16, 1, 0.3, 1];

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section
      id="projects"
      className="relative px-6 py-20 sm:px-10 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index={t("projects.index")}
          label={t("projects.label")}
          title={t("projects.title")}
        />

        <div className="grid gap-px border border-hair bg-hair sm:grid-cols-2">
          {projectList.map((p, i) => {
            const d = t(`projects.${p.id}`, { returnObjects: true });
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, ease: easeOut, delay: (i % 2) * 0.06 }}
                className="group flex flex-col bg-paper p-7 transition-colors duration-300 hover:bg-paperdeep sm:p-8"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <span className="label label-ink">
                    {String(i + 1).padStart(2, "0")} / {d.tag}
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center border border-hair text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                    <ArrowUpRight size={15} />
                  </span>
                </div>

                <h3 className="text-xl leading-snug tracking-[-0.01em] text-ink sm:text-[22px]">
                  {d.name}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-inksoft">
                  {d.blurb}
                </p>

                {p.video && (
                  <div className="mt-5 overflow-hidden border border-hair bg-ink/5">
                    <video
                      src={p.video}
                      controls
                      playsInline
                      preload="metadata"
                      className="aspect-video w-full object-cover"
                    />
                  </div>
                )}

                <div className="mt-auto pt-6">
                  <ul className="mb-5 flex flex-wrap gap-x-4 gap-y-1.5">
                    {d.highlights.map((h) => (
                      <li key={h} className="label">
                        [{h}]
                      </li>
                    ))}
                  </ul>

                  {p.links.length > 0 && (
                    <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-hair pt-4">
                      {p.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noreferrer"
                          className="ul-draw label label-ink inline-flex items-center gap-1.5"
                        >
                          {l.label} <ArrowUpRight size={11} />
                        </a>
                      ))}
                    </div>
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