import type { Metadata } from "next";
import { KeepCurrency } from "@/components/keep-currency";
import { APP_HOST_LABEL, GIFT_REGIONS } from "@/content/gift";
import { JOIN_HREF, notYetAvailable } from "@/content/availability";
import { alternatesFor } from "@/content/i18n";

/**
 * /gift: one month or one year of School & Life, bought for somebody else's
 * child. Her brief of 23 December 2026, wording hers or drawn from pages she
 * has already approved.
 *
 * WHO IS READING. A grandparent, an aunt, a friend. Not a parent, and not
 * somebody who has read the rest of the site, so every sentence assumes the
 * reader has never heard of Truer Measure.
 *
 * THE ORDER, her instruction of 23 December 2026, the third change to this
 * page that day: intro, then the two buttons, then how the gift works.
 *
 *   1 What this is       one paragraph, before any amount
 *   2 The gift           the price and the two buttons, in the visitor's
 *                        own currency, with the Québec and EU note
 *   3 How the gift works the four steps, and the quantity line
 *   4 /watch             the quiet way to look first
 *
 * It was 1, 3, 2, 4 for the first few hours: the four steps sat between the
 * intro and the price. Her instruction moved the price up, so somebody who
 * already knows they want to give this can press a button without reading
 * past it, and the explanation is there underneath for somebody who does not.
 * The copy did not change, only where the two sections sit, and the two
 * background tones moved with them so the page keeps its rhythm: parchment,
 * linen, ghost, linen.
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
      {/* Renders nothing. Keeps the edge function's currency stamp on <html>,
          which is the only thing deciding which region's prices a visitor
          sees. See components/keep-currency.tsx. */}
      <KeepCurrency />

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

      {/* 2. The gift, priced where the visitor is.
          One card, not two: her brief of 23 December 2026 asked for the
          visitor's own currency and nothing else, through the detection the
          home page already uses, and no switcher on this page.

          data-tm-price is that mechanism. app/globals.css hides every element
          carrying it and reveals the one matching data-tm-currency, which
          netlify/edge-functions/currency.ts stamps on <html> before the page
          is delivered. Both cards are in the HTML and one is shown, exactly as
          the home page's three amounts have always worked: the stylesheet has
          chosen before the first paint, so a price is never briefly wrong.

          With no attribute at all, which is the edge function failing, the
          stylesheet falls back to USD. That is her rule too: "the US or
          elsewhere".

          Every button is one of her Stripe Payment Links and goes straight to
          Stripe's own checkout. */}
      <section className="bg-linen px-6 py-16 md:px-10 md:py-[104px]">
        <div className="mx-auto max-w-[920px]">
          <div className="mx-auto mb-12 max-w-[620px] text-center md:mb-14">
            <h2
              className="font-heading mb-[18px] font-medium text-bark"
              style={{ fontSize: "clamp(28px,5vw,50px)", lineHeight: 1.08 }}
            >
              Choose a month or a year.
            </h2>
            <p className="text-smoke" style={{ fontSize: 17, lineHeight: 1.7 }}>
              One gift, one child, paid once.
            </p>
          </div>

          {GIFT_REGIONS.map((region) => (
            <div key={region.currency} data-tm-price={region.currency}>
              <div className="mx-auto flex max-w-[440px] flex-col rounded-[2px] border border-border bg-parchment px-6 pb-9 pt-[42px] text-center md:px-9">
                <div className="mb-[18px] text-[11.5px] font-semibold uppercase tracking-[0.26em] text-rose">
                  {region.currency}
                </div>
                <p className="mb-8 text-[14px] text-smoke">{region.note}</p>

                <div className="flex flex-1 flex-col gap-5">
                  {region.offers.map((offer) => (
                    <div
                      key={offer.term}
                      className="border-t border-border pt-5 first:border-t-0 first:pt-0"
                    >
                      <div className="font-heading text-[15px] uppercase tracking-[0.16em] text-dusk">
                        {offer.label}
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
            </div>
          ))}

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

      {/* 3. How the gift works */}
      <section className="bg-ghost px-6 py-16 md:px-10 md:py-[104px]">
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
