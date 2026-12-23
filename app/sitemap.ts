import type { MetadataRoute } from "next";
import { ENGLISH_ONLY_PATHS, localePath } from "@/content/i18n";

/* Required by `output: "export"`: without it Next treats these metadata routes
   as dynamic and refuses to build. They are static by nature; the content is
   computed once at build time. */
export const dynamic = "force-static";


/**
 * /sitemap.xml, which answered 404 until 5 December 2026.
 *
 * Her instruction: "Add a robots.txt and a sitemap.xml (both return 404
 * today). Include the French pages in the sitemap and point robots.txt to the
 * sitemap."
 *
 * ── THE FRENCH PAGES ARE IN IT TWICE OVER ────────────────────────────────
 *
 * Once as entries of their own, so they can be crawled and ranked as pages,
 * and once as `alternates.languages` on their English twin, so a search engine
 * reads the pair as one page in two languages rather than as two pages
 * competing for the same searches. Both halves matter and neither substitutes
 * for the other. The pairing comes from content/i18n.ts, the same helper the
 * pages' own hreflang tags use, so a sitemap entry cannot disagree with the
 * tag on the page it points at.
 *
 * Three legal documents are English only, by her decision of 9 November 2026
 * (ENGLISH_ONLY_PATHS). They get an entry with no French alternate, because an
 * hreflang pointing at a page that answers 404 is a broken alternate and is
 * reported as one.
 *
 * ── WHY THE LIST IS WRITTEN OUT ──────────────────────────────────────────
 *
 * Next cannot enumerate a static export's routes from inside this function, so
 * the list is explicit. That is a drift risk: add a page, forget this file, and
 * the page is never crawled. scripts/check-launch-build.mjs closes it by
 * comparing the sitemap against the HTML files actually exported, in both
 * directions, so a missing or stale entry fails the build rather than going
 * quietly unindexed.
 *
 * ── WHAT IS DELIBERATELY ABSENT ──────────────────────────────────────────
 *
 * /privacy/website and its French twin: the website's own policy. It is
 * published and reachable, but it is not a page anybody should arrive at from
 * a search, and the product policy at /privacy is the one a parent wants. It
 * is listed below as a known omission rather than forgotten, so the build
 * check knows to expect it missing.
 */

/** Every English route that is its own page. French twins are derived. */
const PAGES = [
  "/",
  "/the-truer-measure",
  "/learn",
  "/inner-circle",
  "/watch",
  "/gift",
  "/withdraw",
  "/terms-of-service",
  "/privacy",
  "/licence",
] as const;

/**
 * Exported so the build check can tell "left out on purpose" from "forgotten".
 * Paths here exist and are reachable but are not offered to crawlers.
 */
export const SITEMAP_OMITS = [
  "/privacy/website",
  "/politique-de-confidentialite/site-web",
];

const BASE = "https://truermeasure.com";

/**
 * How much of the site a crawler should spend its time on, relative to the
 * rest of this file only. Priority is a hint and nothing more; the ordering is
 * the honest part. The home page and the product page are what the site is
 * for; the legal documents are there to be found, not to be ranked.
 */
function priorityFor(path: string): number {
  if (path === "/") return 1;
  if (path === "/the-truer-measure") return 0.9;
  if (path === "/learn" || path === "/inner-circle") return 0.7;
  return 0.3;
}

export default function sitemap(): MetadataRoute.Sitemap {
  /* One date for the whole build. A per-page date would need real edit times,
     and inventing them is worse than omitting them: a lastModified that says
     "today" on every page every deploy teaches a crawler to ignore the field. */
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const path of PAGES) {
    const englishOnly = ENGLISH_ONLY_PATHS.has(path);
    const french = englishOnly ? null : localePath("fr", path);

    entries.push({
      url: BASE + path,
      lastModified,
      priority: priorityFor(path),
      alternates: french
        ? { languages: { en: BASE + path, fr: BASE + french } }
        : undefined,
    });

    if (french) {
      entries.push({
        url: BASE + french,
        lastModified,
        priority: priorityFor(path),
        alternates: { languages: { en: BASE + path, fr: BASE + french } },
      });
    }
  }

  return entries;
}
