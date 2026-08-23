import Link from "next/link";
import { getDict, isLocale, Locale } from "@/lib/i18n";
import Chars from "@/components/Chars";
import { notFound } from "next/navigation";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale as Locale);
  const isFr = locale === "fr";

  return (
    <div className="mx-auto max-w-[1600px] px-6 py-10 md:px-10 md:py-14">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <div className="text-mono text-[11px] tracking-[0.18em] text-accent">● {t.about.kicker}</div>
          <h1 className="mt-2 max-w-full overflow-visible text-display text-[clamp(32px,7vw,72px)] leading-[0.85] md:text-[5vw]">
            <span className="block max-w-full overflow-visible whitespace-nowrap">
              <Chars text={t.about.title} stagger={0.025} />
            </span>
            <span className="block max-w-full overflow-visible whitespace-nowrap text-muted">
              <Chars text={t.about.title2} stagger={0.025} delay={0.16} />
            </span>
          </h1>
          <div className="mt-6 border border-line bg-bg-soft p-4">
            <div className="text-mono text-[10px] tracking-[0.14em] text-muted">AT A GLANCE</div>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between border-b border-line py-2"><span className="text-muted">Location</span><span>Oran, Algeria</span></div>
              <div className="flex justify-between border-b border-line py-2"><span className="text-muted">University</span><span>Ahmed Ben Bella 1</span></div>
              <div className="flex justify-between border-b border-line py-2"><span className="text-muted">Focus</span><span>Cybersecurity</span></div>
              <div className="flex justify-between py-2"><span className="text-muted">Startup</span><span className="text-accent">Mobtakar — مشروع مبتكر</span></div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-[18px] leading-relaxed text-fg">{t.about.p1}</p>
          <p className="text-[17px] leading-relaxed text-muted">{t.about.p2}</p>

          <div className="border border-line bg-bg-soft p-6">
            <div className="text-mono text-[11px] tracking-[0.18em] text-accent">● {t.about.skillsTitle}</div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-mono text-[10px] tracking-[0.12em]">
              {[
                "Cybersecurity — audits, hardening",
                "Next.js / React — product build",
                "TypeScript — typed systems",
                "Tailwind CSS — editorial craft",
                "Leaflet / Mapbox — geo",
                "Three.js / R3F — 3D",
                "Realtime — websockets",
                "Node / SQL — backend",
              ].map((s) => (
                <div key={s} className="border border-line bg-bg px-3 py-2 text-muted">— {s}</div>
              ))}
            </div>
          </div>

          <div className="border border-line p-6">
            <div className="text-mono text-[11px] tracking-[0.18em] text-muted">TIMELINE</div>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex gap-4 border-l-2 border-accent pl-4"><span className="text-mono text-xs text-accent">2026</span><span>{isFr ? "Mobtakar — lancement startup, plateforme collaborative" : "Mobtakar — startup launch, collaborative platform"}</span></div>
              <div className="flex gap-4 border-l border-line pl-4"><span className="text-mono text-xs text-muted">2025—26</span><span>{isFr ? "Sites clients: écoles, salles de sport, clubs" : "Client sites: schools, gyms, football clubs"}</span></div>
              <div className="flex gap-4 border-l border-line pl-4"><span className="text-mono text-xs text-muted">2024—</span><span>Ahmed Ben Bella 1 — {isFr ? "parmi les meilleurs étudiants" : "one of the best students"}</span></div>
            </div>
          </div>

          <Link href={`/${locale}/work`} className="inline-flex h-11 items-center gap-2 bg-accent px-6 text-mono text-[11px] font-medium tracking-[0.14em] text-black hover:brightness-110">
            {isFr ? "Voir les projets" : "View work"} <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
