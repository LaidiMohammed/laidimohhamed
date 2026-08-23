"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Locale } from "@/lib/i18n";

type NavDict = { nav: { work: string; about: string; contact: string } };
export default function Nav({ locale, dict }: { locale: Locale; dict: NavDict }) {
  const pathname = usePathname();
  const other: Locale = locale === "en" ? "fr" : "en";
  const [open, setOpen] = useState(false);

  const links = [
    { href: `/${locale}/work`, label: dict.nav.work },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  // Swap locale preserving rest of path: /en/work -> /fr/work
  function localeHref(target: Locale) {
    if (!pathname) return `/${target}`;
    const parts = pathname.split("/");
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-[10px]">
      <div className="mx-auto flex h-[56px] max-w-[1600px] items-center justify-between px-6 md:px-10">
        <Link href={`/${locale}`} className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center border border-line bg-bg-soft text-mono text-[10px] font-medium leading-none">
            LM
          </span>
          <span className="hidden text-mono text-[11px] tracking-[0.18em] md:block">
            LAIDI MOHAMMED <span className="text-muted">— 2026</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`text-mono text-[11px] tracking-[0.14em] transition-colors ${active ? "text-fg" : "text-muted hover:text-fg"}`}
              >
                {active ? `● ${l.label}` : l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={localeHref(other)}
            className="grid h-8 place-items-center border border-line px-3 text-mono text-[11px] tracking-[0.14em] text-muted transition hover:border-line-strong hover:text-fg"
          >
            {other.toUpperCase()}
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="hidden h-8 place-items-center bg-accent px-4 text-mono text-[11px] font-medium tracking-[0.14em] text-black transition hover:brightness-110 md:grid"
          >
            {locale === "fr" ? "Démarrer" : "Hire me"}
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-8 w-8 place-items-center border border-line md:hidden"
            aria-label="Menu"
          >
            <span className="text-mono text-[10px]">{open ? "✕" : "≡"}</span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-bg px-6 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-mono text-sm tracking-[0.14em]"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
