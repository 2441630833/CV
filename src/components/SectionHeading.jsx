import { motion } from "motion/react";

const easeOut = [0.16, 1, 0.3, 1];

export default function SectionHeading({ index, label, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: easeOut }}
      className="mb-10"
    >
      <div className="flex items-center gap-4 border-b border-hair pb-3">
        <span className="label label-ink">{index}</span>
        <span className="label">{label}</span>
        <span className="hidden h-px flex-1 bg-hair sm:block" />
        <span className="label hidden sm:inline">FIG.</span>
      </div>

      <h2 className="mt-6 max-w-3xl text-[clamp(1.9rem,4.2vw,3rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
        {title}
      </h2>
    </motion.div>
  );
}