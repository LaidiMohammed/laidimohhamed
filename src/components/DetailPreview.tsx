"use client";
import { useState } from "react";

export default function DetailPreview({ slug }: { slug: string }) {
  const [failed, setFailed] = useState(false);
  if (!failed) {
    return (
      <video
        src={`/previews/${slug}.mp4`}
        autoPlay
        muted
        loop
        playsInline
        controls
        preload="metadata"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    );
  }
  return (
    <div className="grid flex-1 place-items-center border border-white/5 bg-[#0B1010] p-6 text-center">
      <div className="space-y-3">
        <div className="mx-auto h-12 w-12 border border-accent/30 bg-accent/10" />
        <div className="text-mono text-[10px] tracking-[0.16em] text-white/50">ANIMATED MOCKUP</div>
        <p className="text-xs leading-relaxed text-muted">
          Drop your screen recording into <span className="text-accent">/public/previews/{slug}.mp4</span> — it will auto-play here and on the cards.
        </p>
      </div>
    </div>
  );
}
