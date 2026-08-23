"use client";
import { useParams } from "next/navigation";
import Chars from "@/components/Chars";

export default function ContactPage() {
  const params = useParams() as { locale: string };
  const locale = params.locale as "en" | "fr";
  const isFr = locale === "fr";

  const items = [
    { k: "Email", v: "hamada.laidi.14@gmail.com", href: "mailto:hamada.laidi.14@gmail.com", label: "Email →" },
    { k: "WhatsApp", v: "+213 559 684 749", href: "https://wa.me/213559684749", label: "Open →" },
    { k: "GitHub", v: "github.com/LaidiMohammed", href: "https://github.com/LaidiMohammed", label: "Open →" },
    { k: "LinkedIn", v: "linkedin.com/in/mohammed-laidi", href: "https://www.linkedin.com/in/mohammed-laidi-30ba7529a", label: "Open →" },
    { k: "Instagram", v: "@mohammed_ld_4", href: "https://www.instagram.com/mohammed_ld_4", label: "Open →" },
  ];

  return (
    <div className="mx-auto max-w-[1600px] px-6 py-10 md:px-10 md:py-14">
      <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="text-mono text-[11px] tracking-[0.18em] text-accent">● CONTACT</div>
          <h1 className="mt-2 max-w-full overflow-visible text-display text-[clamp(32px,8vw,84px)] leading-[0.85] md:text-[6vw]">
            <span className="block max-w-full overflow-visible whitespace-normal break-words">
              <Chars text="Let's build" stagger={0.03} />
            </span>
            <span className="block max-w-full overflow-visible whitespace-normal break-words text-accent">
              <Chars text="something real." stagger={0.03} delay={0.18} />
            </span>
          </h1>
          <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-muted">
            {isFr
              ? "Disponible pour freelance, collaborations et missions cybersécurité / produit. Réponse sous 24h."
              : "Available for freelance, collaborations and cybersecurity/product missions. Replies within 24h."}
          </p>

          <div className="mt-8 space-y-3">
            {items.map((it) => (
              <div key={it.k} className="group flex items-center justify-between gap-4 border border-line bg-bg-soft px-4 py-3 transition hover:border-line-strong">
                <div>
                  <div className="text-mono text-[10px] tracking-[0.14em] text-muted">{it.k}</div>
                  <a href={it.href} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-accent">
                    {it.v}
                  </a>
                </div>
                <a
                  href={it.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-8 place-items-center bg-accent px-4 text-mono text-[10px] font-medium tracking-[0.12em] text-black transition hover:brightness-110"
                >
                  {it.label}
                </a>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget as HTMLFormElement);
            const subject = encodeURIComponent(String(fd.get("subject") || "New project — portfolio"));
            const body = encodeURIComponent(
              `Name: ${fd.get("name")}\nEmail: ${fd.get("email")}\n\n${fd.get("message")}`
            );
            window.location.href = `mailto:hamada.laidi.14@gmail.com?subject=${subject}&body=${body}`;
          }}
          className="border border-line bg-bg-soft p-6 md:p-8"
        >
          <div className="text-mono text-[11px] tracking-[0.18em]">SEND A MESSAGE</div>
          <div className="mt-6 grid gap-4">
            <label className="space-y-1">
              <span className="text-mono text-[10px] tracking-[0.14em] text-muted">YOUR NAME</span>
              <input name="name" required className="w-full border border-line bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent" placeholder="Laidi Mohammed" />
            </label>
            <label className="space-y-1">
              <span className="text-mono text-[10px] tracking-[0.14em] text-muted">EMAIL</span>
              <input name="email" type="email" required className="w-full border border-line bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent" placeholder="you@company.com" />
            </label>
            <label className="space-y-1">
              <span className="text-mono text-[10px] tracking-[0.14em] text-muted">SUBJECT</span>
              <input name="subject" className="w-full border border-line bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent" placeholder="Project inquiry" />
            </label>
            <label className="space-y-1">
              <span className="text-mono text-[10px] tracking-[0.14em] text-muted">MESSAGE</span>
              <textarea name="message" required rows={5} className="w-full resize-none border border-line bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent" placeholder={isFr ? "Parlez-moi de votre projet..." : "Tell me about your project..."} />
            </label>
            <button type="submit" className="h-11 bg-accent text-mono text-[11px] font-medium tracking-[0.14em] text-black hover:brightness-110">
              {isFr ? "Envoyer →" : "Send message →"}
            </button>
            <p className="text-mono text-[10px] leading-relaxed tracking-[0.08em] text-muted">
              {isFr
                ? "Le formulaire ouvre votre client email — aucun tracking, aucune soupe IA."
                : "This opens your email client — no tracking, no AI slop."}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
