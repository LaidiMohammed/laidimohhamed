"use client";
import { motion } from "framer-motion";

type Variant = "up" | "left" | "right" | "zoom";

export default function Reveal({
  children,
  delay = 0,
  variant = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  variant?: Variant;
}) {
  const initial: Record<string, number> = { opacity: 0 };
  const animate: Record<string, number> = { opacity: 1 };

  if (variant === "up") {
    initial.y = 22;
    animate.y = 0;
  } else if (variant === "left") {
    initial.x = -28;
    animate.x = 0;
  } else if (variant === "right") {
    initial.x = 28;
    animate.x = 0;
  } else if (variant === "zoom") {
    initial.scale = 0.94;
    animate.scale = 1;
  }

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
