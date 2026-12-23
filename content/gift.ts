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
 * ── ONE REGION IS ONE CARD ───────────────────────────────────────────────
 *
 * Her brief asked for "a clean Canada (CAD) / United States (USD) selector (or
 * two clear side-by-side cards/sections)". It is two cards. A selector would
 * be a control to learn before a stranger can read a price, and the page has
 * only four buttons on it; both regions fit side by side on a laptop and stack
 * on a phone. It also keeps the gift page clear of `data-tm-price`, the
 * attribute the home page's card uses, which app/globals.css HIDES until the
 * before-paint script names a currency. Nothing on this page depends on
 * JavaScript, a cookie or the edge function to be readable.
 */

export interface GiftOffer {
  /** "month" or "year", as a reader sees it. */
  term: "1 month" | "1 year";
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
  /** The card's heading. */
  name: string;
  /** The currency, named rather than abbreviated into a symbol alone. */
  currency: "CAD" | "USD";
  /** One line under the heading, saying what the buyer is charged in. */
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
        amount: 47,
        display: "CA$47",
        href: "https://buy.stripe.com/9B6eVcgzbc7rfn5cMwe7m0b",
        cta: "Give 1 month",
      },
      {
        term: "1 year",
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
        amount: 47,
        display: "US$47",
        href: "https://buy.stripe.com/4gM4gy0Ad7Rb6QzdQAe7m0c",
        cta: "Give 1 month",
      },
      {
        term: "1 year",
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
