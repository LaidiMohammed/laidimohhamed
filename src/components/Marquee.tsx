export default function Marquee() {
  const items = [
    "CYBERSECURITY",
    "NEXT.JS",
    "TYPESCRIPT",
    "TAILWIND",
    "LEAFLET MAPS",
    "THREE.JS",
    "ADHAN / QURAN API",
    "REALTIME CHAT",
    "WIREFRAMING",
    "SECURITY AUDITS",
    "ORAN · DZ",
  ];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line bg-bg-soft">
      <div className="flex animate-[marquee_28s_linear_infinite] whitespace-nowrap">
        {row.map((it, i) => (
          <span key={i} className="flex items-center gap-6 px-6 py-3 text-mono text-[11px] tracking-[0.16em]">
            <span className="h-1 w-1 rounded-full bg-accent" />
            {it}
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }`}</style>
    </div>
  );
}
