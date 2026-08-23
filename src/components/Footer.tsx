import Link from "next/link";
import { Locale } from "@/lib/i18n";

type FooterDict = { footer: { rights: string; built: string } };
export default function Footer({ locale, dict }: { locale: Locale; dict: FooterDict }) {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-[1600px] px-6 py-10 md:px-10 md:py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="text-display text-[10vw] leading-none md:text-[5vw]">LAIDI</div>
            <div className="text-display text-[10vw] leading-none text-accent md:text-[5vw]">MOHAMMED</div>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-muted">
              {locale === "fr"
                ? "Étudiant en cybersécurité · Fondateur de Mobtakar. Disponible pour missions freelance et collaborations."
                : "Cybersecurity student · Founder of Mobtakar. Available for freelance and collaborations."}
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-mono text-[11px] tracking-[0.18em] text-muted">CONTACT</div>
            <div className="flex flex-col gap-2 text-sm">
              <a href="mailto:hamada.laidi.14@gmail.com" className="hover:text-accent">
                hamada.laidi.14@gmail.com
              </a>
              <a href="https://wa.me/213559684749" target="_blank" className="hover:text-accent">
                +213 559 684 749
              </a>
              <a href="https://github.com/LaidiMohammed" target="_blank" className="hover:text-accent">
                github.com/LaidiMohammed
              </a>
              <a href="https://www.linkedin.com/in/mohammed-laidi-30ba7529a" target="_blank" className="hover:text-accent">
                LinkedIn
              </a>
              <a href="https://www.instagram.com/mohammed_ld_4" target="_blank" className="hover:text-accent">
                Instagram
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-mono text-[11px] tracking-[0.18em] text-muted">NAVIGATION</div>
            <div className="flex flex-col gap-2 text-sm">
              <Link href={`/${locale}/work`} className="hover:text-accent">Work</Link>
              <Link href={`/${locale}/about`} className="hover:text-accent">About</Link>
              <Link href={`/${locale}/contact`} className="hover:text-accent">Contact</Link>
              <span className="text-muted">Oran, Algeria — Remote worldwide</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-mono text-[10px] tracking-[0.14em] text-muted md:flex-row md:justify-between">
          <span>{dict.footer.rights}</span>
          <span>{dict.footer.built}</span>
        </div>
      </div>
    </footer>
  );
}
