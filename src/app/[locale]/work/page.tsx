import { getDict, isLocale, Locale } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import Chars from "@/components/Chars";
import { notFound } from "next/navigation";

export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale as Locale);

  return (
    <div className="mx-auto max-w-[1600px] px-6 py-10 md:px-10 md:py-14">
      <div className="border-b border-line pb-8">
        <div className="text-mono text-[11px] tracking-[0.18em] text-accent">● {t.nav.work} — 09 PROJECTS</div>
        <h1 className="mt-2 text-display text-[clamp(36px,9vw,96px)] leading-[0.85] md:text-[7vw]">
          <span className="block max-w-full overflow-visible whitespace-nowrap">
            <Chars text="Selected" inView stagger={0.03} />
          </span>
          <span className="block max-w-full overflow-visible whitespace-nowrap text-muted">
            <Chars text="work" inView stagger={0.03} delay={0.14} />
          </span>
        </h1>
        <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-muted">
          {locale === "fr"
            ? "Chaque carte est une preview animée — survol pour voir l'interface en action. Projets réels, clients réels, livrés."
            : "Each card is an animated preview — hover to see the UI in motion. Real projects, real clients, shipped."}
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.04}>
            <ProjectCard p={p} locale={locale as Locale} index={i} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
