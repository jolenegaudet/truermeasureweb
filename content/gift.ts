/**
 * THE GIFT OFFER, her brief of 23 December 2026.
 *
 * A one-time gift of School & Life for one child, bought by somebody who is
 * not the parent: a grandparent, an aunt, a friend. One month or one year, in
 * Canadian or United States dollars, paid once. Nothing renews, the buyer has
 * no subscription, and the parent never gives a card.
 *
 * ── THE LINKS ARE THE PRODUCT ────────────────────────────────────────────
 *
 * Each `href` below is a Stripe Payment Link she created and gave word for
 * word. They are the whole checkout: this site collects nothing, runs no
 * function and knows nothing about a purchase. Do not edit a link to "fix" a
 * price; the price lives in Stripe and the number here only describes it.
 *
 * ── WHY THE AMOUNTS ARE WRITTEN OUT ──────────────────────────────────────
 *
 * `amount` is what the Payment Link actually charges, not a figure computed
 * from content/app-prices.ts. A computed figure would silently start lying the
 * day a subscription price changed, because the Payment Link would go on
 * charging the old amount. So the two are kept apart and compared instead:
 * scripts/check-launch-build.mjs asserts that every amount here still equals
 * the site's own monthly or yearly price in the same currency, and fails the
 * build when they drift. The fix for that failure is in Stripe first, here
 * second, never the other way round.
 *
 * ── A VISITOR SEES ONE REGION, NOT TWO ───────────────────────────────────
 *
 * Both regions were side by side until 23 December 2026, later the same day
 * her brief changed it: "show only the visitor's local currency using the
 * site's existing currency detection (data-tm-currency, same mechanism as the
 * main pricing section on /)", and no manual switcher on this page.
 *
 * So each region's card is wrapped in `data-tm-price="CAD"` or
 * `data-tm-price="USD"`, which is the attribute the home page's pricing card
 * has used since 29 October. app/globals.css hides every one of them and
 * reveals the one that matches `data-tm-currency` on <html>, which
 * netlify/edge-functions/currency.ts stamps from the visitor's country before
 * the page is delivered. Nothing new was built for this and nothing in that
 * mechanism was touched.
 *
 * WHAT A VISITOR SEES IN EVERY CASE, which is the part worth being sure of:
 *
 *   Canada                  CAD stamped          the Canadian card
 *   United States           USD stamped          the United States card
 *   the euro area           folded to USD before paint (app/layout.tsx)
 *   anywhere else           USD, by her rule of 4 November 2026
 *   no attribute at all     the United States card, from the
 *                           `html:not([data-tm-currency])` rule in the
 *                           stylesheet. That is JavaScript switched off, or
 *                           the edge function failing, and it is also what
 *                           her brief asks for: "the US or elsewhere".
 *
 * BOTH CARDS ARE STILL IN THE HTML, and one is hidden. That is how the home
 * page's prices have always worked and it is what "the same mechanism" means:
 * the amount cannot be briefly wrong while JavaScript decides, because the
 * stylesheet has already chosen before the first paint. A reader sees one
 * region; somebody reading the source sees two.
 */

export interface GiftOffer {
  /** The machine key: which of the site's two prices this offer must equal.
      scripts/check-launch-build.mjs reads it, so it is not display copy. */
  term: "1 month" | "1 year";
  /** What the option is called on the page, her naming of 23 December 2026. */
  label: string;
  /** What the Payment Link charges, in the region's currency. */
  amount: number;
  /** The price as it is printed, the site's own symbols: CA$47, US$507.60. */
  display: string;
  /** Her Stripe Payment Link, exactly as she gave it. */
  href: string;
  /** The button, which says what pressing it does. */
  cta: string;
}

export interface GiftRegion {
  /** Where this card is for. Not printed: the note below says it in words. */
  name: string;
  /**
   * The currency, and the value of the card's `data-tm-price` attribute. It
   * has to match what the edge function stamps as `data-tm-currency`, or the
   * stylesheet reveals nothing and the page shows no prices at all.
   */
  currency: "CAD" | "USD";
  /** The one line that tells a buyer what they will be charged in. */
  note: string;
  offers: GiftOffer[];
}

export const GIFT_REGIONS: GiftRegion[] = [
  {
    name: "Canada",
    currency: "CAD",
    note: "Charged in Canadian dollars, plus applicable taxes.",
    offers: [
      {
        term: "1 month",
        label: "1 Month Gift",
        amount: 47,
        display: "CA$47",
        href: "https://buy.stripe.com/9B6eVcgzbc7rfn5cMwe7m0b",
        cta: "Give 1 month",
      },
      {
        term: "1 year",
        label: "1 Year Gift",
        amount: 507.6,
        display: "CA$507.60",
        href: "https://buy.stripe.com/8x200i82F2wRb6P13Oe7m0d",
        cta: "Give 1 year",
      },
    ],
  },
  {
    name: "United States",
    currency: "USD",
    note: "Charged in United States dollars, plus applicable taxes.",
    offers: [
      {
        term: "1 month",
        label: "1 Month Gift",
        amount: 47,
        display: "US$47",
        href: "https://buy.stripe.com/4gM4gy0Ad7Rb6QzdQAe7m0c",
        cta: "Give 1 month",
      },
      {
        term: "1 year",
        label: "1 Year Gift",
        amount: 507.6,
        display: "US$507.60",
        href: "https://buy.stripe.com/cNi9AS96Jc7rcaT6o8e7m0e",
        cta: "Give 1 year",
      },
    ],
  },
];

/**
 * Where a parent redeems the code.
 *
 * WRITTEN OUT, AND NOT A LINK, on purpose. The plan buttons on the home page
 * read this host from NEXT_PUBLIC_TM_APP_URL and are gated on SHOW_PRICES, so
 * that no unapproved build can send anyone into registration. None of that
 * applies here: the person reading this page is not the person who signs in.
 * A buyer reads the address, writes it in a card or forwards it, and the
 * parent types it weeks later. So it is text a human copies, with no scheme
 * and nothing for a build mode to get wrong.
 */
export const APP_HOST_LABEL = "app.truermeasure.com";
