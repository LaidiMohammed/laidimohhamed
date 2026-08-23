# Laidi Mohammed — Portfolio

Ultra-lux editorial portfolio — Palomino-level, not AI slop. Dark cinematic (`#070A0A` + electric green `#1AFF85`), grain, Lenis + GSAP ScrollTrigger, custom cursor, preloader, animated mockup previews per project.

**Stack:** Next.js 16 (App Router, src/) · TypeScript · Tailwind v4 · Framer Motion · GSAP · Lenis

**Routes (EN/FR):** `/en`, `/fr`, `/[locale]/work`, `/[locale]/work/[slug]`, `/[locale]/about`, `/[locale]/contact` — 30 static pages.

**Projects:** 9 from `github.com/LaidiMohammed` — Mobtakar (startup, live), Atom DZ, Sakeena Mosque, Cogito, Metal Sport, Learn With Erick, Bendella School, FC Sabah Oran, IA-GEN.

## Run

```bash
npm install
npm run dev   # http://localhost:3000 -> redirects to /en
npm run build # 30/30 SSG, 0 errors
```

## Replace mockups with real videos

Animated CSS mockups are built-in fallback. To show real execution recordings:

1. Record each project (10-20s, 16:9, muted, loop).
2. Export MP4 H.264 ~2-4MB, 1280x720.
3. Drop into `public/previews/<slug>.mp4` (see `public/previews/README.md` for slug list).

Cards and detail pages auto-detect the file — if missing, the animated mockup stays.

## Deploy to Vercel

```bash
git add .
git commit -m "feat: ultra-lux portfolio — Laidi Mohammed"
# create repo on github.com (e.g. LaidiMohammed/portfolio)
git remote add origin https://github.com/LaidiMohammed/portfolio.git
git push -u origin master
```

Then: **vercel.com → Add New Project → Import `LaidiMohammed/portfolio`** — no config needed. Build command `npm run build`, output `.next`.

Env: no env vars required.

## Socials

- Email: hamada.laidi.14@gmail.com
- WhatsApp: +213559684749
- GitHub: LaidiMohammed
- LinkedIn: mohammed-laidi-30ba7529a
- Instagram: mohammed_ld_4
