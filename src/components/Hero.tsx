"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Chars from "./Chars";

export default function Hero({
  line1,
  line2,
}: {
  line1: string;
  line2: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.3]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <div ref={ref} className="w-full">
      <motion.h1
        style={{ scale, opacity, y }}
        className="text-display w-full max-w-full leading-[0.86] tracking-[-0.045em]"
      >
        {/* character-by-character entrance + scroll zoom */}
        <span className="block w-full overflow-visible text-[clamp(44px,12.5vw,176px)] leading-[0.86]">
          <Chars text={line1} stagger={0.032} delay={0.15} />
        </span>
        <span className="block w-full overflow-visible text-[clamp(44px,12.5vw,176px)] leading-[0.86] text-accent">
          <Chars text={line2} stagger={0.032} delay={0.35} />
        </span>
      </motion.h1>
    </div>
  );
}
