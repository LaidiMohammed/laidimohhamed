"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 30, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 400, damping: 30, mass: 0.4 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.body.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (hidden) setHidden(false);
    };
    const onEnter = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.closest('a, button, [data-cursor="hover"]')) setHovering(true);
    };
    const onLeave = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.closest('a, button, [data-cursor="hover"]')) setHovering(false);
    };
    const onOut = () => setHidden(true);
    const onOver = () => setHidden(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);
    document.addEventListener("mouseleave", onOut);
    document.addEventListener("mouseenter", onOver);
    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
      document.removeEventListener("mouseleave", onOut);
      document.removeEventListener("mouseenter", onOver);
    };
  }, [x, y, hidden]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent md:block"
        style={{ x: sx, y: sy, opacity: hidden ? 0 : 1 }}
        animate={{ scale: hovering ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-[36px] w-[36px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/60 md:block"
        style={{ x: sx, y: sy, opacity: hidden ? 0 : 1 }}
        animate={{ scale: hovering ? 1.6 : 1, opacity: hidden ? 0 : hovering ? 0.9 : 0.5 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
