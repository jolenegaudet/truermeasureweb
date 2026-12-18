import type { Metadata } from "next";
import { alternatesFor } from "@/content/i18n";

/**
 * /watch: one video, made to be shared. Added 17 December 2026 on her
 * instruction, wording hers throughout.
 *
 * It is not in the top navigation, by her decision: people arrive from a link
 * someone sent them, so the page holds one video and one button and nothing
 * else competes with them.
 *
 * ENGLISH ONLY. There is no /fr/watch, so "/watch" is in ENGLISH_ONLY_PATHS
 * (content/i18n.ts). That removes the language toggle here and keeps the
 * hreflang and the sitemap from pointing at a French page that would answer 404.
 *
 * THE SHARING PREVIEW. Setting openGraph on a page replaces the layout's
 * openGraph object rather than merging with it, so siteName, type and url are
 * repeated here. It also drops the site image Next would otherwise attach from
 * app/opengraph-image.png (checked in the built HTML: no og:image at all), so
 * SHARE_IMAGE names that same file. It is served at /opengraph-image.png and is
 * 1200 x 630.
 *
 * THE VIDEO is YouTube's privacy-enhanced embed (youtube-nocookie.com), with
 * rel=0 so the suggestions at the end come from this channel only. The child in
 * it, Alex Morgan, is fictional, and the line under the player says so.
 */

const SHARE_TITLE = "See what grades don’t show — Truer Measure";
const SHARE_DESCRIPTION =
  "Watch a 5-minute walkthrough of how Truer Measure turns report cards and everyday moments into a fuller picture of your child.";

const SHARE_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "The Truer Measure by Truer Measure: a living record of your child\u2019s education, school and beyond.",
};

const VIDEO_ID = "f42Sp4N5HZk";

export const metadata: Metadata = {
  title: { absolute: SHARE_TITLE },
  description: SHARE_DESCRIPTION,
  alternates: alternatesFor("/watch"),
  openGraph: {
    siteName: "Truer Measure",
    type: "website",
    url: "/watch",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export default function WatchPage() {
  return (
    <section className="mx-auto max-w-[1080px] px-6 pb-20 pt-16 text-center md:px-10 md:pb-[110px] md:pt-24">
      <h1
        className="font-heading mb-8 font-medium text-bark"
        style={{ fontSize: "clamp(44px,7vw,88px)", lineHeight: 1.0, letterSpacing: "-0.01em" }}
      >
        See what grades don&rsquo;t show.
      </h1>
      <p
        className="mx-auto mb-12 max-w-[640px] text-smoke md:mb-14"
        style={{ fontSize: "clamp(18px,2.3vw,23px)", lineHeight: 1.45 }}
      >
        A report card was never designed to tell the whole story. Watch a 5-minute walkthrough of
        how Truer Measure brings school and everyday life together.
      </p>

      <div className="relative w-full overflow-hidden rounded-[2px] border border-border bg-bark aspect-video">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
          title="See what grades don't show: a walkthrough of Truer Measure"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      <p className="mt-4 text-[14px] text-smoke">Fictional child shown for demonstration.</p>

      <div className="mt-10 flex justify-center">
        <a
          href="/#tiers"
          className="inline-block rounded-[2px] bg-bark px-[34px] py-[17px] text-[14px] font-semibold uppercase tracking-[0.12em] text-parchment no-underline"
        >
          Start your free week
        </a>
      </div>
    </section>
  );
}
