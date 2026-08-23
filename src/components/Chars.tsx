"use client";
import { motion } from "framer-motion";

type Props = {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
  inView?: boolean; // if true, animates on scroll into view; if false, on mount (for hero)
};

export default function Chars({ text, className, stagger = 0.025, delay = 0, inView = false }: Props) {
  const chars = Array.from(text);
  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };
  const charVar = {
    hidden: { y: "108%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      animate={inView ? undefined : "visible"}
      whileInView={inView ? "visible" : undefined}
      viewport={inView ? { once: true, margin: "-10%" } : undefined}
      aria-label={text}
      style={{ display: "inline-block", overflow: "hidden" }}
    >
      {chars.map((c, i) => (
        <span key={i} className={`inline-block overflow-hidden align-bottom ${c === " " ? "w-[0.28em]" : ""}`}>
          <motion.span className="inline-block will-change-transform" variants={charVar}>
            {c === " " ? " " : c}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
