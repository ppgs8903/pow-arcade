# Google SEO Checklist — POW! ARCADE

Mapped to Google Search Central's SEO Starter Guide + Search Essentials
(developers.google.com/search/docs/fundamentals/seo-starter-guide).
Audited against the prerendered `apps/web/dist/client` output
(`BASE_PATH=/pow-arcade/ VITE_SITE_URL=https://ppgs8903.github.io/pow-arcade`).

## Status

| Google guidance | Status |
| --- | --- |
| Crawlable: robots.txt allows CSS/JS/images, points to sitemap | ✅ `Allow: /` + Sitemap line; nothing blocked |
| Sitemap lists only canonical, indexable URLs | ✅ 11 canonical routes; standalone `/games/pow-fruit/` excluded (duplicates `/pow-fruit/`, no own canonical) |
| No `<priority>`/`<changefreq>` reliance (Google ignores both) | ✅ removed; `lastmod` + image entries kept |
| Content visible without JS (prerendered HTML) | ✅ all 11 routes prerendered with full text |
| Crawlable `<a href>` links, descriptive anchor text | ✅ no JS-only nav, no "click here" |
| Descriptive URLs, topical directories | ✅ `/games/`, `/pow-fruit/`, `/blog/<slug>/` |
| Unique, concise, descriptive `<title>` per page | ✅ 35–59 chars, brand-consistent, aligned with H1 |
| Unique meta description, 1–2 sentence summary | ✅ 124–151 chars, no keyword lists |
| `max-image-preview:large`, `max-snippet:-1` | ✅ robots meta on all pages |
| One H1, logical heading order | ✅ verified per route, no skipped levels |
| Images: descriptive alt, near relevant text, dimensions, efficient formats | ✅ WebP where possible, width/height set, empty alt only for decorative |
| Image sitemap entries | ✅ home, game page, 4 blog posts |
| Video: standalone page + VideoObject | ⚠️ promo video not embedded on site yet; add VideoObject + poster + captions when a video page exists |
| Favicon ≥48px, multiple sizes | ✅ 48/96/180/192/512 PNG + SVG |
| Site name: WebSite JSON-LD `name`/`alternateName`, `og:site_name` | ✅ homepage, consistent everywhere |
| Structured data matches visible content, eligible types only | ✅ WebSite, CollectionPage/ItemList, VideoGame, BlogPosting, BreadcrumbList; FAQPage only on `/faq/` where all Q&A are visible (removed from homepage preview); no fake ratings |
| Helpful people-first content, author/date visible | ✅ blog byline "By POW! ARCADE" + date matches BlogPosting schema |
| No meta keywords (Google ignores it) | ✅ removed |
| No keyword stuffing / hidden text | ✅ titles, alt text and copy written naturally |
| Mobile: viewport, tap targets, CLS/LCP basics | ✅ viewport without zoom lock, 44px targets, lazy game iframe, sized images |

## Search Console — owner next steps (needs your Google account)

1. Go to search.google.com/search-console, add a **URL-prefix property**:
   `https://ppgs8903.github.io/pow-arcade/`
2. Verify ownership: easiest is the **HTML tag** method — paste the
   `google-site-verification` meta value into `apps/web/src/routes/__root.tsx`
   head meta, push, wait for Pages deploy, then click Verify.
   (Domain property won't work on github.io — you don't control DNS there.)
3. Sitemaps → submit `sitemap.xml`.
4. URL Inspection on `/` and `/pow-fruit/` → "Test live URL" → confirm
   Google sees the prerendered content, then Request indexing.
5. Check back in a few days: Pages report (indexed count), Enhancements
   (breadcrumbs, FAQ), Core Web Vitals. Expect weeks, not hours, for full effect.
6. Optional: `site:ppgs8903.github.io/pow-arcade` on Google to see indexed pages.
