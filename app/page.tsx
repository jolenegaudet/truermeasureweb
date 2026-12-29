import type { Metadata } from "next";
import { WaitlistButton } from "@/components/waitlist-button";
import { PlanCards } from "@/components/plan-cards";
import { APP_PRICES } from "@/content/app-prices";
import { alternatesFor } from "@/content/i18n";

export const metadata: Metadata = {
  title: "A Truer Measure™",
  // hreflang, so the English and French home pages read as one page in two
  // languages rather than two pages competing for the same searches.
  alternates: alternatesFor("/"),
};

const roomAccess = [
  "Live Room with Jolene, every week",
  "Guest experts",
  "Community between calls",
  "Group Q&A",
];

const circleAccess = [
  "Direct access to Jolene",
  "A small circle, by application",
  "A voice in what Truer Measure builds next",
];

/* THE MOMENTS. Five on 18 December 2026, six and rebalanced on 29 December.

   HER BRIEF OF 29 DECEMBER, in her words: "the examples only speak to parents
   of kids who struggle. Rebalance them so a parent of a straight-A student or
   a high-agency kid also sees themselves." She named these six and this order.
   Two are new, two of the old five stayed where they were, and "When your
   child shines everywhere except on paper" came out because, as she put it, it
   overlaps with the report-card line.

   THAT SPLITS THIS LIST FROM /the-truer-measure, which it did not do before.
   The four that carried over are still character for character the strings in
   the `moments` array of app/the-truer-measure/page.tsx, curly quotes and the
   en dash in "parent–teacher" included, so rewording one there still means
   rewording it here. The two new ones exist only here: her brief was for the
   home page, and the product page keeps its eight in both languages. Neither
   page is wrong, and the home page is now the shorter, broader door.

   NO TERMINAL FULL STOPS, which is the one place these differ from the way she
   typed them. Every line on the site, here and on the product page, is a
   fragment without one, and four of these six are already on the page that
   way. Punctuating the new two to match keeps the six consistent with each
   other and with their twins; repunctuating the other four would be a change
   to live copy she did not ask for.

   "NO ONE ASKED FOR" AND NOT "no one asked them to", which is how she wrote
   the third one. "them" there is the child, and her standing rule is that this
   site never calls a child "they". The meaning is hers and unchanged. */
const moments = [
  "When your child says, “I’m not smart.”",
  "When straight A’s are all anyone sees",
  "When your child starts something no one asked for",
  "When the report card doesn’t match the child you know",
  "Before a parent–teacher meeting",
  "When you notice something about your child you don’t want to forget",
];

// The walkthrough, same video as /watch (app/watch/page.tsx). YouTube's
// privacy-enhanced host, and rel=0 so the suggestions at the end come from this
// channel only. The child in it, Alex Morgan, is fictional, and the line under
// the player says so, here as there.
const VIDEO_ID = "f42Sp4N5HZk";

/**
 * Section order, Jolene 18 December 2026:
 *
 *   1 Hero        the headline, and the two things to do
 *   2 Walkthrough the 5-minute video
 *   3 Moments     when a parent would pull it up
 *   4 Founder     who is behind it
 *   5 Clarity     the app and its price, at #tiers
 *   6 Community   Premium Parents and Inner Circle
 *
 * Her brief: "so parents feel understood, see the product, and meet the founder
 * before hitting the pricing card". Nothing in the pricing card changed, not
 * one word or amount; it is the same <PlanCards> under the same id. What
 * changed is how much a parent knows by the time they reach it.
 *
 * WHAT MOVED. The founder's note came up from the bottom, where her brief of
 * 2 November 2026 had put it, and now sits directly above the price. Its
 * wording is untouched, as it has been through every move. The walkthrough and
 * the five moments are new to this page; the video is the one already on
 * /watch and the moments are the ones already on /the-truer-measure, so no new
 * copy was written for either.
 *
 * ONLY THE ENGLISH PAGE. app/fr/page.tsx still runs the 2 November order with
 * the founder's note last, by her instruction to leave /fr alone, and
 * scripts/check-launch-build.mjs still holds that page to it.
 *
 * ── EARLIER HISTORY, kept because it explains what is here ────────────────
 *
 * Social was section 4 until 1 October 2026, when Jolene asked for the links on
 * every page. They moved into the footer, which the root layout puts on all of
 * them, and the section came out rather than repeat the same three links
 * immediately above the footer that now holds them.
 *
 * The explanation of The Truer Measure (the contrast with a report card, the
 * qualities, what you get, when to pull it up) moved to /the-truer-measure by
 * her decision, so the home page is the door to the three offers. The
 * "See everything that's inside" link under the moments is how a parent gets
 * to that explanation from here.
 *
 * 28 OCTOBER 2026, her brief: the app offer was one product with two plans,
 * which became one plan on 8 December. The single dark "A Truer Measure" card
 * that carried the sales-paused message from 2 October is what the plan cards
 * replaced. content/founding-families.ts keeps every amount, the Stripe ids
 * and SALES_PAUSED exactly as they were.
 */

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="mx-auto max-w-[920px] px-6 pb-[60px] pt-16 text-center md:px-10 md:pb-[72px] md:pt-24">
        {/* The line above the headline states the problem, so the headline can
            be the answer to it. Not an uppercase eyebrow: it is a full
            sentence and tracked capitals make a sentence harder to read. */}
        <p
          className="mx-auto mb-6 max-w-[620px] text-smoke"
          style={{ fontSize: "clamp(18px,2.3vw,23px)", lineHeight: 1.45 }}
        >
          A report card was never designed to tell the whole story.
        </p>
        <h1
          className="font-heading mb-8 text-bark"
          style={{
            fontSize: "clamp(54px,9vw,120px)",
            fontWeight: 500,
            lineHeight: 0.98,
            letterSpacing: "-0.01em",
          }}
        >
          Here&rsquo;s a Truer Measure.
        </h1>
        {/* TWO ACTIONS, her brief of 18 December 2026: buy, or watch first.
            "GET STARTED" was the only button here until today.

            The pair is sized as a pair. The solid button carries a border in
            its own colour so that both are the same height to the pixel, which
            a 1px outline on one of them would otherwise break. The type is a
            step smaller on a phone: "WATCH HOW IT WORKS (5 MIN)" at the
            desktop size and tracking needs about 327px, which is every pixel a
            375px screen has left after the section's padding, so it would sit
            on the edge of wrapping mid-label. flex-wrap puts the second button
            on its own line when even that is not enough. */}
        <div className="flex flex-wrap items-center justify-center gap-[14px] md:gap-[18px]">
          <a
            href="#tiers"
            className="inline-block rounded-[2px] border border-bark bg-bark px-[22px] py-[15px] text-[12.5px] font-semibold uppercase tracking-[0.1em] text-parchment no-underline md:px-[34px] md:py-[17px] md:text-[14px] md:tracking-[0.12em]"
          >
            Start your free week
          </a>
          <a
            href="#walkthrough"
            className="inline-block rounded-[2px] border border-rose-dark bg-transparent px-[22px] py-[15px] text-[12.5px] font-semibold uppercase tracking-[0.1em] text-bark no-underline transition-colors hover:border-bark md:px-[34px] md:py-[17px] md:text-[14px] md:tracking-[0.12em]"
          >
            Watch how it works (5 min)
          </a>
        </div>
      </section>

      {/* 2. The walkthrough.
          id="walkthrough" is what the hero's second button points at. The
          player, its attributes and the line under it match /watch exactly, so
          the two pages behave the same way and there is one video to replace
          rather than two. */}
      <section
        id="walkthrough"
        className="bg-linen px-6 py-16 md:px-10 md:py-[104px]"
      >
        <div className="mx-auto max-w-[1080px]">
          <h2
            className="font-heading mx-auto mb-10 max-w-[640px] text-center font-medium text-bark md:mb-12"
            style={{ fontSize: "clamp(28px,5vw,52px)", lineHeight: 1.08 }}
          >
            See how it works in 5 minutes.
          </h2>

          <div className="relative aspect-video w-full overflow-hidden rounded-[2px] border border-border bg-bark">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
              title="See what grades don't show: a walkthrough of Truer Measure"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <p className="mt-4 text-center text-[14px] text-smoke">
            Fictional child shown for demonstration.
          </p>
        </div>
      </section>

      {/* 3. The moments.
          The same rows, the same heading and the same travel line as section 6
          of /the-truer-measure, five of its eight moments, in her order. */}
      <section className="bg-ghost px-6 py-16 md:px-10 md:py-[104px]">
        <div className="mx-auto max-w-[1000px]">
          <div className="mx-auto mb-[60px] max-w-[620px] text-center">
            <div className="mb-[22px] text-[12.5px] font-semibold uppercase tracking-[0.26em] text-rose">
              What it looks like in real life
            </div>
            <h2
              className="font-heading font-medium text-bark"
              style={{ fontSize: "clamp(32px,5vw,54px)", lineHeight: 1.08 }}
            >
              Pull up the Truer Measure
              <span className="align-super text-[0.55em]">&trade;</span>
            </h2>
          </div>

          <div className="flex flex-col">
            {moments.map((context) => (
              <div
                key={context}
                className="border-t border-border px-1 py-7 text-center"
              >
                <div
                  className="font-heading italic text-dusk"
                  style={{ fontSize: "clamp(21px,2.8vw,29px)" }}
                >
                  {context}
                </div>
              </div>
            ))}
            <div className="border-t border-border" />
          </div>

          {/* TRAVEL. Her words, from /the-truer-measure, where they open with
              "Oh, and". Her brief quoted the three sentences without it, so
              they are here as she wrote them here: on that page the aside
              follows a paragraph it leans on, and on this one it stands by
              itself. */}
          <p
            className="mx-auto mt-12 max-w-[640px] text-center text-smoke"
            style={{ fontSize: 17, lineHeight: 1.75 }}
          >
            Three weeks travelling is three weeks of learning. School marks that
            absent. Your child was present for all of it.
          </p>

          <div className="mt-7 text-center">
            <a
              href="/the-truer-measure"
              className="text-[16px] text-rose underline underline-offset-4 transition-colors hover:text-bark"
            >
              See everything that&rsquo;s inside &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* 4. The founder's note, now directly above the price.
          Her brief of 2 November 2026 moved it to the end of the page: "after
          the offers and their supporting explanations… Preserve its wording."
          Her brief of 18 December 2026 moved it back up, so a parent meets her
          before the pricing card rather than after it. Not one word of it has
          changed through either move; only where it sits. The French home page
          keeps the 2 November position. */}
      <section className="bg-linen px-6 py-16 md:px-10 md:py-[104px]">
        <div className="mx-auto grid max-w-[1080px] items-center gap-10 md:gap-16 md:grid-cols-[0.85fr_1.15fr]">
          <div className="flex justify-center">
            {/* THE FOUNDER'S PHOTO, resized 5 December 2026. Her instruction:
                "Compress /founder.png (about 4.5 MB, 3375 by 3375 pixels),
                which is shown at about 280 pixels wide. Create a web-sized
                version (about 600 pixels wide, modern format such as WebP or
                AVIF, with a fallback), keep the same look, and update the page
                markup to use it with correct width and height. Keep the
                original file out of the page."

                It was a 3375x3375 PNG, 4.4 MB, drawn at min(280px, 70vw).
                Every visitor downloaded roughly a hundred and forty times the
                pixels they were shown, and it was the largest thing on the
                site by a wide margin.

                NOT next/image. The site is a static export with
                images.unoptimized set, so that component was emitting a plain
                <img> and resizing nothing; it cannot express the <picture>
                element this needs. Dropping it here costs no behaviour and
                buys the format fallback.

                width and height are the real pixels of the file the browser
                loads, which is what she asked for and what reserves the right
                box before it arrives. The style below still draws it at
                min(280px, 70vw), so 600 is a little over 2x at the size it is
                actually seen.

                Not lazy, deliberately: on a phone this section is short enough
                to be near the fold, and a face that fades in late reads as a
                broken page. */}
            <picture>
              <source srcSet="/founder-600.avif" type="image/avif" />
              <source srcSet="/founder-600.webp" type="image/webp" />
              <img
                src="/founder-600.jpg"
                alt="Jolene, founder of Truer Measure"
                width={600}
                height={600}
                decoding="async"
                className="block rounded-full object-cover object-top"
                style={{ width: "min(280px, 70vw)", aspectRatio: "1/1" }}
              />
            </picture>
          </div>
          <div>
            <div className="mb-[26px] text-center text-[12.5px] font-semibold uppercase tracking-[0.26em] text-rose md:text-left">
              A note from the founder
            </div>
            <p
              className="font-heading mb-7 text-bark"
              style={{
                fontSize: "clamp(24px,3vw,34px)",
                lineHeight: 1.4,
              }}
            >
              For nearly <em>25 years</em> I helped create the report cards
              families bring home, first as a teacher writing them, later as a
              principal signing them.
            </p>
            <p
              className="mb-[22px] text-smoke"
              style={{ fontSize: 17, lineHeight: 1.75 }}
            >
              I sat through hundreds of parent–teacher meetings watching families
              try to find their child inside a paragraph of carefully worded
              comments. And I kept seeing the same thing: the qualities and
              skills that mattered most, the quiet belief that a child is capable
              of more than the box they&rsquo;ve just been placed in, were
              nowhere on the pages.
            </p>
            <p className="text-smoke" style={{ fontSize: 17, lineHeight: 1.75 }}>
              That&rsquo;s why I created A Truer Measure: a living account of
              your child&rsquo;s education, school and{" "}
              <em className="italic text-bark">beyond</em>.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Clarity: the app and its price.
          Keeps id="tiers" because the hero's first button points at it and that
          anchor is in social posts and emails that are already out, and on
          /watch and /the-truer-measure. The card itself is untouched. */}
      <section
        id="tiers"
        className="bg-parchment px-6 pb-16 pt-16 md:px-10 md:pb-[100px] md:pt-[110px]"
      >
        <div className="mx-auto max-w-[1180px]">
          <PlanCards locale="en" prices={APP_PRICES} />
        </div>
      </section>

      {/* 6. Community and Proximity.
          Premium Parents and Inner Circle, exactly as they were: the same cards,
          the same GoHighLevel waitlist and application forms, the same tags,
          the same wording. Neither card has ever carried a price and her rule
          is that neither ever will, so there is nothing here to keep in step
          with the plan cards. */}
      <section className="bg-linen px-6 pb-16 pt-16 md:px-10 md:pb-[100px] md:pt-[104px]">
        <div className="mx-auto max-w-[860px]">
          <div className="mx-auto mb-12 max-w-[560px] text-center md:mb-14">
            <h2
              className="font-heading mb-[18px] font-medium text-bark"
              style={{ fontSize: "clamp(28px,5vw,52px)", lineHeight: 1.08 }}
            >
              Continue with Community.
            </h2>
            <p className="text-smoke" style={{ fontSize: 17, lineHeight: 1.7 }}>
              Grow with Proximity.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            {/* Tier 2 — Premium Parents */}
            <div className="flex flex-col items-center rounded-[2px] border border-border bg-ghost px-6 pb-[46px] pt-[50px] text-center md:px-9">
              <div className="mb-4 text-[11.5px] font-semibold uppercase tracking-[0.26em] text-rose">
                Community
              </div>
              <div
                className="font-heading mb-[18px] font-medium text-bark"
                style={{ fontSize: 34, lineHeight: 1.06 }}
              >
                Premium
                <br />
                Parents
              </div>
              <p className="font-heading mb-7 text-[19px] text-dusk">
                Premium Parents as Learning Leaders
              </p>
              <div
                className="mb-9 flex flex-col gap-[10px] text-smoke"
                style={{ fontSize: 14 }}
              >
                {roomAccess.map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
              <div className="flex-1" />
              <WaitlistButton
                tag="waitlist-elite-learning-leaders"
                label="Join the waitlist"
                modalEyebrow="Premium Parents"
                modalTitle="Join the Premium Parents waitlist."
                submitLabel="Join the waitlist"
                variant="outline-rose-dark"
              />
            </div>

            {/* Tier 3 — Inner Circle */}
            <div className="flex flex-col items-center rounded-[2px] border border-warm bg-blush px-6 pb-[46px] pt-[50px] text-center md:px-9">
              <div className="mb-4 text-[11.5px] font-semibold uppercase tracking-[0.26em] text-rose">
                Proximity
              </div>
              <div
                className="font-heading mb-[18px] font-medium text-bark"
                style={{ fontSize: 34, lineHeight: 1.06 }}
              >
                Inner
                <br />
                Circle
              </div>
              <p className="font-heading mb-7 text-[19px] text-dusk">
                Help shape what&rsquo;s next
              </p>
              <div
                className="mb-9 flex flex-col gap-[10px] text-smoke"
                style={{ fontSize: 14 }}
              >
                {circleAccess.map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
              <div className="flex-1" />
              <WaitlistButton
                tag="applied-inner-circle"
                label="Apply"
                modalEyebrow="Help Shape What's Next"
                modalTitle="Apply to Inner Circle."
                submitLabel="Submit application"
                variant="outline-rose"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
