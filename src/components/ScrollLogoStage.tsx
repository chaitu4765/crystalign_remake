import { useLayoutEffect, useRef, type RefObject } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const emblem = "/images/crystalign-emblem.png";
const edgeDepths = [-4, -2, 0, 2, 4];

type ScrollLogoStageProps = {
  contentRef: RefObject<HTMLElement | null>;
  slotRef: RefObject<HTMLDivElement | null>;
};

export default function ScrollLogoStage({ contentRef, slotRef }: ScrollLogoStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: contentRef, offset: ["start start", "end end"] });
  const reduceMotion = Boolean(useReducedMotion());

  // Read the hero slot on layout changes so the emblem starts beside or below the copy.
  useLayoutEffect(() => {
    const track = trackRef.current;
    const slot = slotRef.current;
    if (!track || !slot) return;
    const place = () => {
      const bounds = slot.getBoundingClientRect();
      const origin = track.getBoundingClientRect();
      track.style.setProperty("--slot-top", `${bounds.top - origin.top}px`);
      track.style.setProperty("--slot-center", `${bounds.left - origin.left + bounds.width / 2}px`);
      track.style.setProperty("--slot-height", `${bounds.height}px`);
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(slot.parentElement ?? slot);
    observer.observe(slot);
    observer.observe(track);
    return () => observer.disconnect();
  }, [slotRef]);

  const x = useTransform(scrollYProgress, [0, 0.16, 0.38, 0.62, 0.84, 1], ["0vw", "-3vw", "-10vw", "5vw", "-7vw", "0vw"]);
  const y = useTransform(scrollYProgress, [0, 0.16, 0.38, 0.62, 0.84, 1], ["0vh", "7vh", "-5vh", "9vh", "-3vh", "0vh"]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 0.14, 0.38, 0.62, 0.84, 1], [1, 0.82, 0.75, 0.8, 0.65, 0.58]);
  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.24, 0.45, 0.72, 0.92, 1], [1, 0.46, 0.3, 0.24, 0.2, 0.17, 0.14]);

  return (
    <div ref={trackRef} className="scroll-logo-track" aria-hidden="true">
      <motion.div
        className={`scroll-logo-stage${reduceMotion ? " is-reduced-motion" : ""}`}
        style={reduceMotion ? undefined : { x, y, scale, opacity }}
      >
        <motion.div className="scroll-logo-plate" style={{ rotateY: reduceMotion ? 0 : rotateY }}>
          <img className="scroll-logo-back" src={emblem} alt="" width={1254} height={1254} draggable={false} />
          {edgeDepths.map(depth => (
            <span key={depth} className="scroll-logo-edge" style={{ transform: `translateZ(${depth}px)` }} />
          ))}
          <img className="scroll-logo-front" src={emblem} alt="" width={1254} height={1254} draggable={false} />
        </motion.div>
      </motion.div>
    </div>
  );
}
