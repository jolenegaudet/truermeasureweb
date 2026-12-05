import type { MetadataRoute } from "next";

/* Required by `output: "export"`: without it Next treats these metadata routes
   as dynamic and refuses to build. They are static by nature; the content is
   computed once at build time. */
export const dynamic = "force-static";


/**
 * /robots.txt, which answered 404 until 5 December 2026.
 *
 * Her instruction: "Add a robots.txt and a sitemap.xml (both return 404 today).
 * Include the French pages in the sitemap and point robots.txt to the sitemap."
 *
 * ── IT ALLOWS EVERYTHING, AND THAT IS THE DECISION ───────────────────────
 *
 * A marketing site wants to be found, and a 404 here already allowed
 * everything: a crawler that cannot fetch robots.txt treats the site as open.
 * So this file changes nothing about what may be crawled. What it adds is the
 * Sitemap line, which is the only reliable way to tell a crawler the French
 * pages exist, and a single place to say otherwise later.
 *
 * NOTHING IS DISALLOWED, deliberately, including the two policy pages the
 * sitemap leaves out. Leaving a page out of a sitemap says "do not spend your
 * crawl budget here"; Disallow says "do not look", and a search engine may
 * then show the URL with no description, which is worse than indexing it
 * properly. The website privacy policy is a real document a parent is entitled
 * to read.
 *
 * NO AI-CRAWLER RULES EITHER. Adding them is a decision about her business,
 * not a cleanup, and she has not been asked. If she wants GPTBot,
 * ClaudeBot, CCBot or Google-Extended blocked, each is one more rule here.
 *
 * The host and sitemap URLs are absolute and must stay that way: a relative
 * Sitemap line is ignored by every major crawler.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://truermeasure.com/sitemap.xml",
    host: "https://truermeasure.com",
  };
}
