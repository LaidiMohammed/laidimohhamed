import Link from "next/link";
import { getDict, isLocale, Locale } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import Marquee from "@/components/Marquee";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import ScrollProgress from "@/components/ScrollProgress";
import Chars from "@/components/Chars";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale as Locale);
  const featured = projects.slice(0, 6);

  return (
    <>
      <Preloader />
      <ScrollProgress />

      {/* HERO */}
      <section className="relative overflow-visible border-b border-line">
        {/* grid bg with subtle zoom on scroll */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:80px_80px]" />
        <div className="relative mx-auto max-w-[1600px] px-6 pt-10 pb-10 md:px-10 md:pt-14 md:pb-12">
          <div className="flex flex-wrap items-center gap-3 text-mono text-[10px] tracking-[0.16em] text-muted">
            <span className="inline-flex items-center gap-2 border border-accent/30 bg-accent/10 px-2.5 py-1 text-accent">
              <span className="h-1.5 w-1.5 animate-pulse bg-accent" />
              {t.hero.kicker}
            </span>
            <span className="hidden h-3 w-px bg-line md:block" />
            <span className="hidden md:inline">ORAN — ALGERIA · EST. 2024</span>
          </div>

          <div className="mt-6 w-full max-w-full overflow-visible md:mt-8">
            <Hero line1={t.hero.line1} line2={t.hero.line2} />
          </div>

          <div className="mt-6 grid gap-8 border-t border-line pt-6 md:grid-cols-[1.1fr_0.9fr] md:pt-8">
            <p className="max-w-[52ch] text-[17px] leading-relaxed text-muted md:text-[19px]">
              {t.hero.sub}
            </p>
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-3 gap-4 border border-line bg-bg-soft/50 p-4">
                <div>
                  <div className="text-display text-[28px] leading-none">09</div>
                  <div className="text-mono text-[10px] tracking-[0.14em] text-muted">PROJECTS</div>
                </div>
                <div>
                  <div className="text-display text-[28px] leading-none">05</div>
                  <div className="text-mono text-[10px] tracking-[0.14em] text-muted">CLIENTS</div>
                </div>
                <div>
                  <div className="text-display text-[28px] leading-none text-accent">01</div>
                  <div className="text-mono text-[10px] tracking-[0.14em] text-muted">STARTUP</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/${locale}/work`}
                  className="inline-flex h-11 items-center gap-2 bg-accent px-6 text-mono text-[11px] font-medium tracking-[0.14em] text-black hover:brightness-110"
                >
                  {t.hero.ctaWork} <span>→</span>
                </Link>
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex h-11 items-center gap-2 border border-line px-6 text-mono text-[11px] tracking-[0.14em] hover:border-line-strong"
                >
                  {t.hero.ctaContact}
                </Link>
              </div>
            </div>
          </div>

          <a
            href="#work"
            className="mt-8 flex cursor-pointer items-center justify-between border-t border-line pt-4 text-mono text-[10px] tracking-[0.14em] text-muted hover:text-fg"
          >
            <span className="flex items-center gap-2">
              <span className="h-px w-8 bg-line-strong" /> {t.hero.scroll} <span className="animate-bounce">↓</span>
            </span>
            <span className="hidden md:inline">SCROLL — EXPLORE SELECTED WORK ↓</span>
            <span>© 2026</span>
          </a>
        </div>
      </section>

      <Marquee />

      {/* FEATURED */}
      <section id="work" className="mx-auto max-w-[1600px] scroll-mt-16 px-6 py-12 md:px-10 md:py-16">
        <Reveal variant="left">
          <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-mono text-[11px] tracking-[0.18em] text-accent">● {t.featured.kicker}</div>
              <h2 className="mt-2 text-display text-[clamp(24px,5.2vw,56px)] leading-[0.9] md:text-[4.2vw]">
                <span className="block max-w-full overflow-visible whitespace-normal break-words">
                  <Chars text={t.featured.title} inView stagger={0.022} />
                </span>
                <span className="block max-w-full overflow-visible whitespace-normal break-words text-muted">
                  <Chars text={t.featured.title2} inView stagger={0.022} delay={0.12} />
                </span>
              </h2>
            </div>
            <Link
              href={`/${locale}/work`}
              className="inline-flex h-10 items-center gap-2 border border-line px-5 text-mono text-[11px] tracking-[0.14em] hover:border-line-strong"
            >
              {t.featured.viewAll} <span>↗</span>
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06} variant={i % 3 === 0 ? "left" : i % 3 === 1 ? "zoom" : "right"}>
              <ProjectCard p={p} locale={locale as Locale} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* MOBTAKAR SPOTLIGHT */}
      <section className="border-y border-line bg-bg-soft">
        <div className="mx-auto grid max-w-[1600px] gap-0 md:grid-cols-[1.15fr_0.85fr]">
          <Reveal variant="left">
            <div className="px-6 py-10 md:px-10 md:py-14">
              <div className="text-mono text-[11px] tracking-[0.18em] text-accent">● {t.mobtakar.kicker}</div>
              <h3 className="mt-3 max-w-full overflow-visible whitespace-nowrap text-display text-[clamp(32px,7.5vw,72px)] leading-none md:text-[5.5vw]">
                <Chars text={t.mobtakar.title} inView stagger={0.04} />
              </h3>
              <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-muted">{t.mobtakar.desc}</p>

              <div className="mt-8 grid grid-cols-3 gap-3 border border-line bg-bg p-4">
                {(t.mobtakar.stats as { v: string; k: string }[]).map((s) => (
                  <div key={s.k} className="border-r border-line pr-4 last:border-0">
                    <div className="text-display text-[28px] leading-none">{s.v}</div>
                    <div className="text-mono text-[10px] tracking-[0.12em] text-muted">{s.k}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://academic-communication-platform.vercel.app"
                  target="_blank"
                  className="inline-flex h-11 items-center gap-2 bg-accent px-6 text-mono text-[11px] font-medium tracking-[0.14em] text-black hover:brightness-110"
                >
                  {t.mobtakar.cta} <span>↗</span>
                </a>
                <Link
                  href={`/${locale}/work/mobtakar`}
                  className="inline-flex h-11 items-center border border-line px-6 text-mono text-[11px] tracking-[0.14em] hover:border-line-strong"
                >
                  Case study
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 text-mono text-[10px] tracking-[0.12em] text-muted">
                <span className="border border-line px-2 py-1">Next.js</span>
                <span className="border border-line px-2 py-1">TypeScript</span>
                <span className="border border-line px-2 py-1">Vercel</span>
                <span className="border border-line px-2 py-1">مشروع مبتكر</span>
              </div>
            </div>
          </Reveal>

          <Reveal variant="zoom">
            <div className="relative border-t border-line bg-bg p-6 md:border-l md:border-t-0 md:p-10">
              <div className="border border-line bg-bg-soft">
                <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="ml-2 text-mono text-[9px] tracking-[0.14em] text-muted">academic-communication-platform.vercel.app</span>
                  <span className="ml-auto h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                </div>
                <div className="aspect-[4/3] bg-[#0B1010] p-4">
                  <div className="flex h-full flex-col gap-3">
                    <div className="flex gap-2">
                      <div className="h-7 flex-1 border border-white/10 bg-white/[0.04]" />
                      <div className="h-7 w-20 bg-accent" />
                    </div>
                    <div className="grid flex-1 grid-cols-[120px_1fr] gap-3">
                      <div className="space-y-2 border border-white/10 p-2">
                        <div className="h-2 w-3/4 bg-white/20" />
                        <div className="space-y-1 pt-2">
                          <div className="h-1 bg-white/10" /><div className="h-1 bg-white/10" /><div className="h-1 w-2/3 bg-white/10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="border border-accent/20 bg-accent/10 p-2 text-[11px] text-white">Welcome to Mobtakar — collaborate, share, build.</div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-16 border border-white/10 bg-white/[0.03]" />
                          <div className="h-16 border border-white/10 bg-white/[0.03]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-mono text-[10px] tracking-[0.14em] text-muted">
                LIVE PREVIEW — AUTO-ANIMATED MOCKUP · HOVER TO INTERACT
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="mx-auto max-w-[1600px] px-6 py-12 md:px-10 md:py-16">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal variant="left">
            <div>
              <div className="text-mono text-[11px] tracking-[0.18em] text-accent">● {t.about.kicker}</div>
              <h2 className="mt-2 text-display text-[clamp(24px,5vw,56px)] leading-[0.9] md:text-[3.8vw]">
                <span className="block max-w-full overflow-visible whitespace-normal break-words">
                  <Chars text={t.about.title} inView stagger={0.022} />
                </span>
                <span className="block max-w-full overflow-visible whitespace-normal break-words text-muted">
                  <Chars text={t.about.title2} inView stagger={0.022} delay={0.1} />
                </span>
              </h2>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="space-y-4">
              <p className="text-[17px] leading-relaxed text-muted">{t.about.p1}</p>
              <p className="text-[17px] leading-relaxed text-muted">{t.about.p2}</p>
            <div className="grid grid-cols-2 gap-3 pt-4 text-mono text-[10px] tracking-[0.12em]">
              {[
                "Cybersecurity",
                "Next.js / React",
                "TypeScript",
                "Tailwind",
                "Leaflet / Maps",
                "Three.js",
                "Realtime",
                "Security Audit",
              ].map((s) => (
                <div key={s} className="border border-line bg-bg-soft px-3 py-2 text-muted">
                  — {s}
                </div>
              ))}
            </div>
              <Link
                href={`/${locale}/about`}
                className="inline-flex h-10 items-center gap-2 border border-line px-5 text-mono text-[11px] tracking-[0.14em] hover:border-line-strong"
              >
                More about me <span>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="border-t border-line bg-accent text-black">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <div className="text-mono text-[11px] tracking-[0.18em] opacity-60">CONTACT — AVAILABLE NOW</div>
            <div className="text-display text-[clamp(28px,6vw,64px)] leading-none md:text-[4vw]">
              <span className="block max-w-full overflow-visible whitespace-normal break-words">
                <Chars text={t.contact.title} inView stagger={0.028} />
              </span>
              <span className="block max-w-full overflow-visible whitespace-normal break-words">
                <Chars text={t.contact.title2} inView stagger={0.028} delay={0.1} />
              </span>
            </div>
          </div>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex h-12 items-center justify-center gap-2 border border-black/20 bg-black px-8 text-mono text-[11px] tracking-[0.14em] text-white hover:bg-black/90"
          >
            {t.hero.ctaContact} — hamada.laidi.14@gmail.com <span>↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
