"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n += Math.floor(Math.random() * 7) + 3;
      if (n >= 100) {
        n = 100;
        clearInterval(id);
        setTimeout(() => setDone(true), 450);
      }
      setCount(n);
    }, 45);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg px-6 py-6 md:px-10 md:py-8"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-start justify-between">
            <div className="text-mono text-[10px] tracking-[0.2em] text-muted">
              LAIDI MOHAMMED — PORTFOLIO 2026
            </div>
            <div className="text-mono text-[10px] tracking-[0.2em] text-muted">
              ORAN · DZ
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-baseline gap-4">
              <span className="text-display text-[18vw] leading-none md:text-[11vw]">
                {String(count).padStart(3, "0")}
              </span>
              <span className="text-mono text-xs text-muted -translate-y-4">%</span>
            </div>
            <div className="h-[1px] w-full overflow-hidden bg-line">
              <motion.div
                className="h-full bg-accent"
                initial={{ width: 0 }}
                animate={{ width: `${count}%` }}
                transition={{ ease: "linear", duration: 0.1 }}
              />
            </div>
            <div className="flex justify-between text-mono text-[10px] leading-none text-muted">
              <span>LOADING — PLEASE WAIT</span>
              <span className="hidden md:inline">BUILT FOR REAL CLIENTS — NO AI SLOP</span>
            </div>
          </div>

          <div className="text-mono text-[10px] tracking-[0.18em] text-muted">
            CYBERSECURITY · FULL-STACK · PRODUCT
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
