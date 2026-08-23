"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import type { Project } from "@/lib/projects";
import { Locale } from "@/lib/i18n";

function ImagePreview({ slug }: { slug: string }) {
  const [failed, setFailed] = useState(false);
  const [triedPng, setTriedPng] = useState(false);
  const [src, setSrc] = useState(`/images/${slug}.jpg`);
  if (failed) return null;
  return (
    <img
      src={src}
      alt=""
      onError={() => {
        if (!triedPng) {
          setTriedPng(true);
          setSrc(`/images/${slug}.png`);
        } else {
          setFailed(true);
        }
      }}
      className="absolute inset-0 h-full w-full object-cover"
      loading="lazy"
    />
  );
}

function VideoPreview({ slug }: { slug: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <video
      src={`/previews/${slug}.mp4`}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

function Mockup({ slug }: { slug: string }) {
  const common = "absolute inset-0";
  if (slug === "cogito") {
    return (
      <div className={common + " bg-[#0B0E10] p-3"}>
        <div className="flex h-full flex-col gap-1.5">
          {[
            { who: "You", text: "Need a fast realtime layer?" },
            { who: "Cogito", text: "Rooms · typing · presence — sub 40ms." },
            { who: "You", text: "Ship it." },
          ].map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.18 }} className={`max-w-[78%] border px-2 py-1.5 text-[10px] ${i === 1 ? "self-start border-white/10 bg-white/[0.04] text-white/70" : "self-end border-accent/30 bg-accent/10 text-white"}`}>
              <span className="text-mono text-[7px] tracking-[0.12em] text-white/40">{m.who}</span>
              <div>{m.text}</div>
            </motion.div>
          ))}
          <div className="mt-auto flex items-center gap-2 border border-white/10 bg-white/[0.02] px-2 py-1 text-mono text-[7px] tracking-[0.12em] text-white/40">
            <span className="h-1.5 w-1.5 animate-pulse bg-accent" /> COGITO IS TYPING...
          </div>
        </div>
      </div>
    );
  }
  if (slug === "mobtakar") {
    return (
      <div className={common + " bg-[#0B1010] p-3"}>
        <div className="flex h-full flex-col gap-2">
          <div className="flex items-center gap-1.5 border-b border-white/10 pb-2">
            <span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="ml-2 text-mono text-[8px] tracking-[0.16em] text-white/40">mobtakar.app — projects / messages</span>
          </div>
          <div className="grid flex-1 grid-cols-[140px_1fr] gap-2">
            <div className="space-y-2 border border-white/10 bg-white/[0.03] p-2">
              {["Génie Civil", "Informatique", "Cybersécurité"].map((c, i) => (
                <motion.div key={c} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.12 }} className="flex items-center gap-2 border border-white/10 bg-white/[0.04] px-2 py-1.5">
                  <span className="h-1.5 w-1.5 bg-accent" /> <span className="text-mono text-[8px] text-white/70">{c}</span>
                </motion.div>
              ))}
              <div className="space-y-1 pt-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-1.5 w-full bg-white/10" style={{ width: `${70 + i * 8}%` }} />
                ))}
              </div>
            </div>
            <div className="space-y-2">
              {[
                { t: "Projet fin d'études — partage docs", u: "You · 2m" },
                { t: "Besoin binôme cybersécurité", u: "Sara · 5m" },
              ].map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.15 }} className="border border-white/10 bg-white/[0.04] p-2">
                  <div className="text-[10px] leading-tight text-white/80">{m.t}</div>
                  <div className="text-mono text-[7px] tracking-[0.12em] text-white/40">{m.u}</div>
                </motion.div>
              ))}
              <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.2, delay: 0.9 }} className="h-6 border border-accent/30 bg-accent/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (slug === "atom-dz") {
    return (
      <div className={common + " bg-[#080E0E] p-3"}>
        <div className="relative h-full overflow-hidden border border-white/10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:22px_22px]" />
          <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/50" />
          <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, delay: 0.12 }} className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20" />
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-accent shadow-[0_0_12px_rgba(26,255,133,0.8)]" />
          <div className="absolute bottom-2 left-2 border border-white/10 bg-black/60 px-2 py-1 text-mono text-[7px] tracking-[0.14em] text-white/60">ORAN · 35.69°N 0.64°W · 12 SERVICES</div>
        </div>
      </div>
    );
  }
  if (slug === "sakeena-mosque") {
    return (
      <div className={common + " bg-[#0A0C0A] p-3"}>
        <div className="flex h-full gap-2">
          <div className="flex w-[92px] flex-col gap-2 border border-white/10 bg-white/[0.03] p-2">
            <div className="text-mono text-[7px] tracking-[0.16em] text-white/40">PRAYER TIMES</div>
            {[
              ["Fajr", "05:42"],
              ["Dhuhr", "12:48"],
              ["Asr", "16:15"],
              ["Maghrib", "18:42"],
            ].map(([k, v], i) => (
              <div key={k} className="flex justify-between border-b border-white/5 py-1 text-[9px] text-white/70">
                <span>{k}</span><motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.1 }} className="text-accent">{v}</motion.span>
              </div>
            ))}
          </div>
          <div className="flex-1 border border-white/10 bg-white/[0.02] p-2">
            <div className="text-mono text-[7px] tracking-[0.16em] text-white/40">QURAN — 2:255</div>
            <div className="mt-2 text-[10px] leading-relaxed text-white/70">ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ...</div>
            <motion.div initial={{ width: 0 }} animate={{ width: "68%" }} transition={{ duration: 1, delay: 0.6 }} className="mt-3 h-1 bg-accent/60" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={common + " bg-[#0C0F0F] p-3"}>
      <div className="flex h-full flex-col gap-2">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="h-2 w-2 bg-white/20" /><span className="h-2 w-2 bg-white/20" /><span className="h-2 w-2 bg-white/20" />
          <span className="text-mono text-[7px] tracking-[0.14em] text-white/30">{slug}.dz</span>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-2">
          <div className="col-span-2 space-y-2">
            <motion.div initial={{ width: 0 }} animate={{ width: "90%" }} transition={{ duration: 0.7, delay: 0.2 }} className="h-3 bg-white/80" />
            <motion.div initial={{ width: 0 }} animate={{ width: "70%" }} transition={{ duration: 0.7, delay: 0.35 }} className="h-1.5 bg-white/20" />
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="h-14 border border-white/10 bg-white/[0.03]" />
              <div className="h-14 border border-accent/30 bg-accent/10" />
            </div>
          </div>
          <div className="space-y-2 border border-white/10 bg-white/[0.02] p-2">
            <div className="h-1.5 w-3/4 bg-white/20" />
            <div className="space-y-1">
              <div className="h-1 bg-white/10" /><div className="h-1 bg-white/10" /><div className="h-1 w-2/3 bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ p, locale, index }: { p: Project; locale: Locale; index: number }) {
  const directHref = p.live || p.href;
  return (
    <a href={directHref} target="_blank" rel="noopener noreferrer" className="group block border border-line bg-bg-soft transition hover:border-line-strong" data-cursor="hover">
      <div className="flex items-center justify-between border-b border-line px-4 py-2 text-mono text-[10px] tracking-[0.14em] text-muted">
        <span>{(index + 1).toString().padStart(2, "0")} — {p.category}</span>
        <span className="text-muted-2">{p.year}</span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-bg">
        <Mockup slug={p.slug} />
        <ImagePreview slug={p.slug} />
        <VideoPreview slug={p.slug} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
        <div className="absolute bottom-3 right-3 grid h-7 w-7 place-items-center border border-white/15 bg-black/50 text-white backdrop-blur transition group-hover:bg-accent group-hover:text-black">
          <span className="text-[11px]">↗</span>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-[22px] font-semibold leading-none tracking-tight md:text-[24px]">{p.title}</h3>
          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.color }} />
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{locale === "fr" ? p.description.fr : p.description.en}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="border border-line bg-bg px-2 py-1 text-mono text-[9px] tracking-[0.12em] text-muted">
              {s}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
