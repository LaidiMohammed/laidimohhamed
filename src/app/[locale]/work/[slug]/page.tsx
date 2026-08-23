import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { isLocale, getDict, Locale } from "@/lib/i18n";
import DetailPreview from "@/components/DetailPreview";
import Chars from "@/components/Chars";

export function generateStaticParams() {
  const locales = ["en", "fr"];
  return projects.flatMap((p) => locales.map((locale) => ({ locale, slug: p.slug })));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const dict = getDict(locale as Locale);
  const isFr = locale === "fr";

  return (
    <div className="mx-auto max-w-[1600px] px-6 py-10 md:px-10 md:py-14">
      <Link href={`/${locale}/work`} className="text-mono text-[11px] tracking-[0.14em] text-muted hover:text-fg">
        ← {dict.nav.work}
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="text-mono text-[11px] tracking-[0.18em] text-accent">
            {p.category} — {p.year}
          </div>
          <h1 className="mt-2 max-w-full overflow-visible whitespace-nowrap text-display text-[clamp(32px,8vw,84px)] leading-none md:text-[6vw]">
            <Chars text={p.title} stagger={0.04} />
          </h1>
          <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-muted">
            {isFr ? p.description.fr : p.description.en}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="border border-line bg-bg-soft px-3 py-1.5 text-mono text-[10px] tracking-[0.12em]">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border border-line bg-bg-soft p-4 text-sm">
            <div>
              <div className="text-mono text-[10px] tracking-[0.14em] text-muted">ROLE</div>
              <div className="mt-1">{isFr ? p.role.fr : p.role.en}</div>
            </div>
            <div>
              <div className="text-mono text-[10px] tracking-[0.14em] text-muted">YEAR</div>
              <div className="mt-1">{p.year}</div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={p.href}
              target="_blank"
              className="inline-flex h-11 items-center gap-2 border border-line px-6 text-mono text-[11px] tracking-[0.14em] hover:border-line-strong"
            >
              GitHub <span>↗</span>
            </a>
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                className="inline-flex h-11 items-center gap-2 bg-accent px-6 text-mono text-[11px] font-medium tracking-[0.14em] text-black hover:brightness-110"
              >
                Live site <span>↗</span>
              </a>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="aspect-[4/3] border border-line bg-bg-soft p-3">
            <div className="flex h-full flex-col gap-3">
              <div className="flex items-center gap-1.5 border-b border-line pb-2">
                <span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="ml-2 text-mono text-[9px] tracking-[0.14em] text-muted">{p.slug}.dz — preview</span>
              </div>
              <div className="flex flex-1 overflow-hidden border border-white/5 bg-[#0B1010]">
                <DetailPreview slug={p.slug} />
              </div>
            </div>
          </div>
          <div className="border border-line bg-bg-soft p-4 text-mono text-[10px] leading-relaxed tracking-[0.12em] text-muted">
            STACK — {p.stack.join(" · ")} · BUILT FOR REAL USERS · NO TEMPLATE
          </div>
        </div>
      </div>
    </div>
  );
}
