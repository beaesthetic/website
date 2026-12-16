---
type: wayfinder:grilling
status: closed
blocked_by: [01-prerender-seo-need]
assignee: petretiandrea
---
## Question
How do the URLs and navigation carry over? That covers history mode with a GitHub Pages 404 fallback or prerender, hash anchors (`/#services` and similar) with scroll behaviour, document titles, the `:serviceName` slug scheme, and old links that must keep working.

## Resolution
Decided with the user:
- Service cards, the logo and nav items are real links, not click handlers on `div`s.
- URLs are unchanged: `/`, `/services/:name` (Firestore `name` is the slug) and `/promo`. Both `/promo` and `/promo/` resolve. The canonical form is whichever GitHub Pages serves natively once prerendered (check with `curl -I`).
- Hash anchors (`/#services`, `/#section-where-i-am`, `/#timetables`, `/#partners`, `/#contacts`) keep working with smooth scroll and a fixed app-bar offset, including when arriving from other routes. No scroll to an empty selector.
- A real not-found page covers unknown paths and unknown service slugs, prerendered to `404.html`.
- Each route sets its own title and meta description (services: "{service title} | BeAesthetic"). The build generates `sitemap.xml` (with the service slugs from Firestore) and `robots.txt`.
- No redirects are needed for old URLs. The legal pages stay static and outside the app.
