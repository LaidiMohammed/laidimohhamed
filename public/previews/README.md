# Previews — how to replace animated mockups with real videos

Each project card currently shows a **CSS-animated mockup** (no AI slop, pure code). To show real execution videos:

1. Screen-record each project (10-20s, 16:9, muted, loop-friendly).
2. Export as MP4 (H.264, ~2-4MB max, 1280x720).
3. Drop it here with exact slug name:

```
public/previews/mobtakar.mp4
public/previews/atom-dz.mp4
public/previews/sakeena-mosque.mp4
public/previews/cogito.mp4
public/previews/metal-sport.mp4
public/previews/learn-with-erick.mp4
public/previews/bendella-school.mp4
public/previews/fc-sabah-oran.mp4
public/previews/ia-gen.mp4
```

The card component at `src/components/ProjectCard.tsx` will auto-detect the file if present — or keep the animated mockup as fallback. Detail pages at `src/app/[locale]/work/[slug]/page.tsx` also look for `/previews/<slug>.mp4`.

Tip: keep them muted + autoplay + loop. Add `poster: /previews/<slug>.jpg` for fast LCP.
