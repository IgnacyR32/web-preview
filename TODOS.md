# TODOS

Items deferred from /plan-eng-review (2026-06-20). Each has full context so future-you knows why it exists.

---

## TODO-1: Run Lighthouse on sisiwroclaw.pl before writing any code

**What:** Open Chrome DevTools → Lighthouse tab → run against https://sisiwroclaw.pl (mobile, all categories). Record real scores for Performance, SEO, Accessibility, Best Practices.

**Why:** The pitch panel Tab 2 (Score Comparison) currently uses fabricated estimates (Performance ~45, SEO ~55, Accessibility ~60). Manual audit suggests SEO is actually ~40-50 (4-character meta description, no Open Graph, no address). Wrong numbers shown to a skeptical technical stakeholder destroy credibility instantly.

**Pros:** Pitch panel reflects reality from day one. No last-minute panic on Day 6.

**Cons:** Takes 10 minutes, requires Chrome.

**Context:** PageSpeed Insights API quota was exhausted during the eng review session (2026-06-20). Run manually from browser: https://pagespeed.web.dev/?url=https://sisiwroclaw.pl. Screenshot and paste scores into js/pitch.js before any other build work.

**Depends on:** Nothing — no code required. Do this first.

---

## TODO-2: Image sourcing spike — treat as half-day, not a checkbox

**What:** Decide on Day 1 whether to use real venue photos (from the company) or Unsplash fallback. If Unsplash: curate 3-5 atmospheric images before any build work begins. If real photos: schedule color-grading and compression as a separate half-day.

**Why:** Stock photography for a premium nightclub that doesn't look generic takes 2-3 hours of search and selection. Images compressed to WebP under 200KB each take additional time. Wrong images (flat lighting, crowded tourist stock) make the demo look like a template, not a premium concept — the visual proof of atmosphere is what sells the contrast with the current site.

**Pros:** Forces the Day 1 asset decision early. Prevents the "we'll just use placeholder" drift that produces a visually weak demo.

**Cons:** None — this is time already required, just explicitly scheduled.

**Context:** The plan's Day 1 "Collect assets" step lists image sourcing as a checkbox alongside folder structure setup. In reality it is the hardest Day 1 task. If the company has venue photos: ask on Day 0 (today). If not: block 3 hours on Day 1 for Unsplash curation and compression before touching index.html.

**Depends on:** Access to company photos (ask today) or confirmed decision to use Unsplash.
