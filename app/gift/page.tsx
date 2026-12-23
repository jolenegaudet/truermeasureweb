import type { Metadata } from "next";
import { APP_HOST_LABEL, GIFT_REGIONS } from "@/content/gift";
import { JOIN_HREF, notYetAvailable } from "@/content/availability";
import { alternatesFor } from "@/content/i18n";

/**
 * /gift: one month or one year of School & Life, bought for somebody else's
 * child. Her brief of 23 December 2026, wording hers or drawn from pages she
 * has already approved.
 *
 * WHO IS READING. A grandparent, an aunt, a friend. Not a parent, and not
 * somebody who has read the rest of the site. So the page says what the thing
 * is before it says what it costs, and every sentence assumes the reader has
 * never heard of Truer Measure.
 *
 * "AN ONLINE TOOL FOR PARENTS", her instruction, and never "an app" or "a
 * software". The only "app" on this page is inside app.truermeasure.com, which
 * is an address rather than a description. scripts/check-launch-build.mjs
 * holds the page to that.
 *
 * NOT IN THE NAVIGATION, like /watch: people arrive from a link somebody sent
 * them, or from her. It is in the sitemap, because a grandparent searching for
 * a gift is exactly who should find it.
 *
 * ENGLISH ONLY. There is no /fr/gift, so "/gift" is in ENGLISH_ONLY_PATHS
 * (content/i18n.ts). That removes the language toggle and keeps the hreflang
 * and the sitemap from pointing at a French page that would answer 404.
 *
 * THE CHECKOUT IS STRIPE'S, four Payment Links she created, in content/gift.ts
 * with the reasoning. This site collects nothing: no form, no function, no
 * record. The page is four links and the sentences a stranger needs before
 * pressing one.
 *
 * THE SHARING PREVIEW. Setting openGraph on a page replaces the layout's
 * object rather than merging with it, so siteName, type and url are repeated
 * here, and SHARE_IMAGE names the site image explicitly because Next otherwise
 * drops it. Same shape as /watch, and for the same reason.
 */

const SHARE_TITLE = "Give Truer Measure as a gift";
const SHARE_DESCRIPTION =
  "One month or one year of Truer Measure for a child you love. A one-time gift: no subscription for you, no card for the parent, and nothing renews.";

const SHARE_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "The Truer Measure by Truer Measure: a living record of your child\u2019s education, school and beyond.",
};

export const metadata: Metadata = {
  title: { absolute: SHARE_TITLE },
  description: SHARE_DESCRIPTION,
  alternates: alternatesFor("/gift"),
  openGraph: {
    siteName: "Truer Measure",
    type: "website",
    url: "/gift",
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

/* The four points of her brief, in her order, as a numbered list because they
   happen in that order: what you are buying, what it does not commit anyone
   to, what arrives, and what the parent does with it. */
const steps = [
  {
    heading: "You give one month or one year.",
    body: (
      <>
        A one-time gift of School &amp; Life, the paid plan, for one child. You
        choose the length and pay once.
      </>
    ),
  },
  {
    heading: "Nothing renews.",
    body: (
      <>
        You are not starting a subscription, and the parent is never asked for a
        credit card. When the month or the year is over, it is over, and the
        family decides what happens next.
      </>
    ),
  },
  {
    heading: "Jolene emails you the gift code.",
    body: (
      <>
        After you pay, she sends you the code herself. Each one works once, for
        one child. Wrap it, print it or forward it, whichever suits the way you
        are giving it.
      </>
    ),
  },
  {
    heading: "The parent signs in and enters it.",
    body: (
      <>
        At <span className="font-semibold text-bark">{APP_HOST_LABEL}</span>,
        under &ldquo;Have a code?&rdquo;. That is the whole of what the parent
        has to do.
      </>
    ),
  },
];

export default function GiftPage() {
  const closed = notYetAvailable.en;

  return (
    <>
      {/* 1. What this is */}
      <section className="mx-auto max-w-[920px] px-6 pb-[52px] pt-16 text-center md:px-10 md:pb-16 md:pt-24">
        <div className="mb-[22px] text-[12.5px] font-semibold uppercase tracking-[0.26em] text-rose">
          A gift for a family
        </div>
        <h1
          className="font-heading mb-7 text-balance font-medium text-bark"
          style={{
            fontSize: "clamp(42px,7vw,86px)",
            lineHeight: 1.02,
            letterSpacing: "-0.01em",
          }}
        >
          Give Truer Measure
          <span className="align-super text-[0.42em]">&trade;</span> as a gift.
        </h1>
        <p
          className="mx-auto mb-6 max-w-[660px] text-smoke"
          style={{ fontSize: "clamp(18px,2.3vw,23px)", lineHeight: 1.5 }}
        >
          Truer Measure is an online tool for parents. It keeps a child&rsquo;s
          report cards, schoolwork and everyday moments in one place, and helps
          a parent see what keeps showing up across all of it.
        </p>
        <p
          className="mx-auto max-w-[620px] text-smoke"
          style={{ fontSize: 17, lineHeight: 1.75 }}
        >
          Grandparents, aunts, uncles and friends can give it for a month or a
          year. You pay once. The family gets the whole of it.
        </p>
      </section>

      {/* 2. How the gift works */}
      <section className="bg-linen px-6 py-16 md:px-10 md:py-[104px]">
        <div className="mx-auto max-w-[820px]">
          <h2
            className="font-heading mb-12 text-center font-medium text-bark md:mb-14"
            style={{ fontSize: "clamp(28px,5vw,50px)", lineHeight: 1.08 }}
          >
            How the gift works.
          </h2>

          <ol className="flex flex-col">
            {steps.map(({ heading, body }, i) => (
              <li
                key={heading}
                className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 border-t border-border py-7 md:gap-x-7"
              >
                <div
                  className="font-heading text-rose"
                  style={{ fontSize: 26, lineHeight: 1.1 }}
                >
                  {i + 1}
                </div>
                <div>
                  <div className="font-heading mb-[10px] text-[21px] text-bark md:text-[23px]">
                    {heading}
                  </div>
                  <p className="text-smoke" style={{ fontSize: 16.5, lineHeight: 1.75 }}>
                    {body}
                  </p>
                </div>
              </li>
            ))}
            <li className="border-t border-border" />
          </ol>

          {/* Her fourth rule, which is about the checkout rather than the gift,
              so it sits under the list instead of inside it. */}
          <p
            className="mx-auto mt-10 max-w-[620px] text-center text-smoke"
            style={{ fontSize: 16.5, lineHeight: 1.75 }}
          >
            Buying for more than one grandchild? You can change the quantity at
            checkout. One gift covers one child.
          </p>
        </div>
      </section>

      {/* 3. The two regions.
          Side by side on a laptop, stacked on a phone, in the order her brief
          listed them. Every button is one of her Stripe Payment Links and goes
          straight to Stripe's own checkout. */}
      <section className="bg-ghost px-6 py-16 md:px-10 md:py-[104px]">
        <div className="mx-auto max-w-[920px]">
          <div className="mx-auto mb-12 max-w-[620px] text-center md:mb-14">
            <h2
              className="font-heading mb-[18px] font-medium text-bark"
              style={{ fontSize: "clamp(28px,5vw,50px)", lineHeight: 1.08 }}
            >
              Choose where you are.
            </h2>
            <p className="text-smoke" style={{ fontSize: 17, lineHeight: 1.7 }}>
              The gift is the same either way. Only the currency you are charged
              in changes.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            {GIFT_REGIONS.map((region) => (
              <div
                key={region.currency}
                className="flex flex-col rounded-[2px] border border-border bg-parchment px-6 pb-9 pt-[42px] text-center md:px-9"
              >
                <div className="mb-3 text-[11.5px] font-semibold uppercase tracking-[0.26em] text-rose">
                  {region.currency}
                </div>
                <div
                  className="font-heading mb-[14px] font-medium text-bark"
                  style={{ fontSize: 32, lineHeight: 1.06 }}
                >
                  {region.name}
                </div>
                <p className="mb-8 text-[14px] text-smoke">{region.note}</p>

                <div className="flex flex-1 flex-col gap-5">
                  {region.offers.map((offer) => (
                    <div
                      key={offer.term}
                      className="border-t border-border pt-5 first:border-t-0 first:pt-0"
                    >
                      <div className="font-heading text-[15px] uppercase tracking-[0.16em] text-dusk">
                        {offer.term}
                      </div>
                      <div
                        className="font-heading mt-1 text-bark"
                        style={{ fontSize: 40, lineHeight: 1.1 }}
                      >
                        {offer.display}
                      </div>
                      <a
                        href={offer.href}
                        className="mt-4 inline-block w-full rounded-[2px] border border-bark bg-bark px-5 py-[15px] text-[13px] font-semibold uppercase tracking-[0.12em] text-parchment no-underline"
                      >
                        {offer.cta}
                      </a>
                    </div>
                  ))}
                </div>

                <p className="mt-7 text-[13.5px] text-smoke">
                  Paid once. Nothing renews.
                </p>
              </div>
            ))}
          </div>

          {/* WHERE THE GIFT CANNOT BE REDEEMED YET.
              Both sentences are hers, from content/availability.ts, the same
              two the pricing card prints. The refusal itself is untouched: the
              app still declines sign-ups from Québec and the European Union,
              and a gift code is no use to a parent who cannot open an account.
              Selling one without saying so would be selling something that
              does not work. */}
          <p
            className="mx-auto mt-12 max-w-[620px] text-center text-[14px] text-smoke"
            style={{ lineHeight: 1.7 }}
          >
            {closed.lead}{" "}
            <a href={JOIN_HREF} className="text-rose underline underline-offset-2">
              {closed.join}
            </a>
            .
          </p>
        </div>
      </section>

      {/* 4. The quiet way to look first. */}
      <section className="bg-linen px-6 py-14 md:px-10 md:py-[72px]">
        <p
          className="mx-auto max-w-[620px] text-center text-smoke"
          style={{ fontSize: 17, lineHeight: 1.75 }}
        >
          Want to see how it works first?{" "}
          <a
            href="/watch"
            className="text-rose underline underline-offset-4 transition-colors hover:text-bark"
          >
            Watch the 5-minute walkthrough
          </a>
          .
        </p>
      </section>
    </>
  );
}
