import { motion, useReducedMotion } from "motion/react";

type TimelineCase = {
  name: string;
  image: string;
  description: string;
};

type CaseTimelineProps = {
  cases: TimelineCase[];
  imageFor: (name: string) => string;
};

export default function CaseTimeline({ cases, imageFor }: CaseTimelineProps) {
  const reduceMotion = Boolean(useReducedMotion());

  const updateGlare = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--glare-x", `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
    event.currentTarget.style.setProperty("--glare-y", `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
  };

  const resetGlare = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--glare-x", "50%");
    event.currentTarget.style.setProperty("--glare-y", "50%");
  };

  return (
    <ol className="case-timeline" aria-label="Clear aligner Treatable Conditionstions">
      {cases.map((item, index) => {
        const entersFrom = index % 2 === 0 ? -52 : 52;
        return (
          <motion.li
            key={item.name}
            className={`case-timeline-row${index % 2 === 0 ? " is-left" : " is-right"}`}
            initial={reduceMotion ? false : { opacity: 0, x: entersFrom, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
          >
            <article
              className="case-timeline-card"
              onPointerMove={updateGlare}
              onPointerLeave={resetGlare}
            >
              <div className="case-timeline-image">
                <img src={imageFor(item.image)} alt={`${item.name} dental alignment`} loading="lazy" />
              </div>
              <div className="case-timeline-copy">
                <span className="case-timeline-count">Case {index + 1}</span>
                <h2>{item.name}</h2>
                <p>{item.description}</p>
                <a className="text-link" href="/contact-us/">Book Appointment <span>↗</span></a>
              </div>
            </article>
            <span className="case-timeline-marker" aria-hidden="true" />
          </motion.li>
        );
      })}
    </ol>
  );
}
