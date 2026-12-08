/**
 * THE FOUNDING FAMILIES OFFER. Every number and promise about it on the site
 * comes from this one file.
 *
 * Jolene's ruling, 30 September 2026, replacing the 29 September offer
 * (US$47 until 30 June 2027, then US$67, charged in USD only):
 *
 *   - Founding Families, limited to the first 50 families. No closing date,
 *     and no places-left counter on the site (she handles that on social).
 *   - First 3 monthly payments: CA$39 / US$27 / EUR23. Counted from each
 *     family's own start date, which Stripe does natively (a coupon that
 *     repeats for 3 months), so the page and the billing cannot drift apart.
 *   - Then CA$59 / US$42 / EUR35 a month.
 *   - Charged in the family's currency, not converted from USD.
 *   - Tax added on top at checkout ("plus applicable taxes"). How it is
 *     calculated is an accountant question, still open.
 *   - The Feedback button is included for the first 3 months.
 *
 * The Terms of Service draft (app repo, legal/terms-of-service.md section 2)
 * was rewritten the same day to match.
 *
 * Stripe was configured for it the same day (see CHECKOUT_URL below).
 */

/**
 * ================= SALES PAUSED, 2 October 2026 =================
 *
 * Jolene is restructuring the offer, the feature packaging and the pricing for
 * The Truer Measure (named The Hidden Report Card until 9 November 2026). Until
 * she gives the new structure, a visitor must not be able to buy the current
 * one, in either language.
 *
 * THIS IS HISTORY AS OF 9 November 2026, when the app launched with its own two
 * plans and its own prices (content/app-plans.ts, content/app-prices.ts).
 * SALES_PAUSED below is read by nothing that renders. What is paused is this
 * Founding Families offer, which was never bought from and whose amounts, caps
 * and Stripe ids are all still below, untouched.
 *
 * WHAT WAS REMOVED FROM THE PUBLIC PAGES, and nothing else:
 *   the price block and its currency buttons, "Limited to 50 families",
 *   "Your first 3 months", "Founding Families", the billing terms line, the
 *   Terms consent line that belonged to the buy button, "Start here", "Join as
 *   a Founding Family", the offer section on the product page, and the hero
 *   link to it. Premium Parents and Inner Circle are untouched.
 *
 * WHAT IS STILL HERE, intact and ready: every amount, the cap, the intro
 * length, the Stripe ids below, CHECKOUT_URL, `checkoutReady`, `offerFr`, and
 * components/offer-price.tsx with its currency switching and per-currency tax
 * wording. Nothing was deleted from this file.
 *
 * THE MARKUP that rendered the offer is in git, not in comments here, which is
 * the cleaner recovery path: `git show 1cb767c -- app/page.tsx
 * app/fr/page.tsx app/hidden-report-card/page.tsx
 * app/fr/hidden-report-card/page.tsx` is the last state before the pause.
 *
 * STILL LIVE IN STRIPE, deliberately: both payment links are active and
 * reachable by anyone holding the url, because deactivating a live link is a
 * decision about money and about whatever already carries that url (social
 * posts, emails, the GoHighLevel welcome workflow). Neither has ever been
 * bought from: 0 of 50 on each, checked 2 October 2026.
 */
export const SALES_PAUSED = true;

/**
 * THE CLOSE at the end of the product page, in both languages.
 *
 * ── WHAT THIS REPLACED, 9 November 2026 ───────────────────────────────────
 *
 * It was `salesPause`, and it said "The Hidden Report Card™ is evolving. What
 * started as a way to see more of your child than a traditional report card
 * could show is becoming something much more." under a "Be the first to know."
 * email capture. Her instruction: "This is not longer true… It's live."
 *
 * Both halves of it had stopped being true on the same day. The product was
 * renamed, and it launched: prices are on, the buttons reach
 * app.truermeasure.com, and the three documents are published. A page that
 * ends by promising news about a launch that already happened asks a parent to
 * join a list instead of starting.
 *
 * WHAT THIS SAYS INSTEAD, and what it is careful not to say. It states that
 * the product is open and sends the reader back to the plan cards at the top
 * of the same page. It quotes no price and names no plan: those live in
 * content/app-plans.ts and content/app-prices.ts, which the cards read, so the
 * close cannot drift away from the amounts a parent is actually charged.
 *
 * The French is her own register from /fr: vous, the -ez imperative, and no
 * agreement with the reader's gender.
 */
export const closing = {
  en: {
    heading: "It’s open.",
    /* Her wording, 9 November 2026, replacing "Everything above is in the app
       now." The dashboard is the thing a parent actually opens, and naming it
       says the product is a place rather than a promise. */
    story:
      "The dashboard is yours to use. Bring together what you already have, start seeing what keeps showing up, and keep adding as your child grows.",
    /* "See the two plans" until 8 December 2026, when the free School card
       came off the pricing section and there was one plan to see. Her word
       dropped, nothing else rewritten. */
    cta: "See the plan",
    /* Back to the plan card on this same page, which carries the live price,
       the billing choice and the currency handoff. Not a second link into the
       app: a purchase should begin in one place. */
    ctaHref: "#plans",
  },
  fr: {
    heading: "C’est ouvert.",
    story:
      "Le tableau de bord est à vous. Rassemblez ce que vous avez déjà, voyez ce qui revient, et continuez d’ajouter à mesure que votre enfant grandit.",
    /* "Voyez les deux forfaits" jusqu'au 8 décembre 2026, avec l'anglais. */
    cta: "Voyez le forfait",
    ctaHref: "#plans",
  },
} as const;

export const PRICE_SCOPE = "one child";

/** Places at the introductory rate. Enforced by the checkout link, not here. */
export const FOUNDING_CAP = 50;

/** Monthly payments at the introductory rate, from each family's own start. */
export const INTRO_MONTHS = 3;

/**
 * `tax` is how the amount is quoted, not a preference: in Stripe the euro price
 * is tax-inclusive and the other two are tax-exclusive (price
 * price_1ULSNkAJm8m0sW6o4QAKiVLB, 30 September 2026). A page must say which,
 * because "plus applicable taxes" under a euro price would be false.
 */
export type Price = {
  code: "CAD" | "USD" | "EUR";
  symbol: string;
  intro: number;
  standard: number;
  tax: "exclusive" | "inclusive";
};

/** Canadian first: most of the audience is in New Brunswick. */
export const prices: Price[] = [
  { code: "CAD", symbol: "CA$", intro: 39, standard: 59, tax: "exclusive" },
  { code: "USD", symbol: "US$", intro: 27, standard: 42, tax: "exclusive" },
  { code: "EUR", symbol: "€", intro: 23, standard: 35, tax: "inclusive" },
];

const list = (pick: (p: Price) => number) => prices.map((p) => `${p.symbol}${pick(p)}`).join(" / ");
export const INTRO_LIST = list((p) => p.intro);
export const STANDARD_LIST = list((p) => p.standard);

/**
 * The checkout for the new offer, created in Stripe on 30 September 2026:
 *   price   price_1ULPkSAJm8m0sW6oV8ZLcZaV  US$42 / CA$59 / EUR35 a month, tax exclusive
 *   coupon  WAJkw9F9   US$15 / CA$20 / EUR12 off, repeating 3 months, max 50
 *   code    FOUNDINGFAMILY (max 50), prefilled by the URL so nobody types it
 *   link    plink_1ULPkTAJm8m0sW6oRUgngR3U, automatic tax on, closes after 50
 *           completed checkouts (restrictions.completed_sessions.limit)
 * The old FOUNDING47 link (buy.stripe.com/dRmfZg96J6N75MvaEoe7m08) was switched off.
 *
 * v2, 30 September 2026 (EU rules): price price_1ULSNkAJm8m0sW6o4QAKiVLB "founding_families_monthly_v2"
 * with the euro amount VAT-inclusive (CA$ and US$ still tax-exclusive), and
 * link buy.stripe.com/28EeVc1Eh8Vf8YH6o8e7m0a: same cap of 50, same coupon and
 * code, plus a required "Start my access right away" field recording the
 * express request EU law needs for access within the 14-day withdrawal period.
 * The v1 link (cNidR8er…m09) is switched off when this is published.
 */
export const CHECKOUT_URL: string =
  "https://buy.stripe.com/28EeVc1Eh8Vf8YH6o8e7m0a?prefilled_promo_code=FOUNDINGFAMILY";
export const checkoutReady = CHECKOUT_URL !== "";

/**
 * Stripe customer portal sign-in, created 30 September 2026 (configuration
 * bpc default): cancel at the end of the billing period, update card and
 * email, see invoices. A parent signs in with the email she paid with and a
 * one-time code Stripe sends her. Needed for online cancellation (California
 * Bus. & Prof. Code 17602(d) requires it for online sign-ups).
 */
/* MOVED 5 December 2026 to content/manage-url.ts, and it must not come back.
   components/footer.tsx is a client component in the root layout, so importing
   one string from this file sent the whole file to the browser on every page,
   prices and all. That file says the rest. Import MANAGE_URL from there. */

export const TERMS_PATH = "/terms-of-service";

export const DEMO_URL = "https://truermeasure-preview.azurewebsites.net/#home";

/**
 * How long a child's record is kept after a membership ends, before it is
 * deleted with notice. Jolene's ruling, 29 September 2026.
 * The app repo's privacy-policy.md section 9 needs this number too.
 */
export const RETENTION_AFTER_END = "a year";

/** Jolene's wording, 30 September 2026 ("a Feedback button or possible private calls"). */
export const offerNote =
  "You’re joining early, so you get an introductory rate and ways to tell us what to build next: a Feedback button, and possibly private calls.";

/**
 * Split in two on 1 October 2026. The price block states the standing price in
 * the currency the parent chose, so a page showing that block must not list all
 * three underneath it.
 *
 * The tax sentence is per currency, from `prices` above: CA$ and US$ are quoted
 * before tax, the euro price has VAT inside it. One sentence covering all three
 * was only possible while all three were on screen at once.
 */
export const STANDARD_AFTER_INTRO =
  `Then ${STANDARD_LIST} per month. Plus applicable taxes on CA$ and US$ prices; euro prices include VAT.`;

/** Cancellation is online since the Stripe customer portal went up, 30 September 2026. */
export const CANCELLATION_TERMS =
  "Billed monthly. Cancel online any time before your next payment, or by email. You keep access until the end of the billing period you have paid for.";

/** Both lines together, for anywhere that needs the whole statement at once. */
export const billingTerms: string[] = [STANDARD_AFTER_INTRO, CANCELLATION_TERMS];

/** What a founding family gets, and for how long. */
export const foundingIncludes: { what: string; howLong: string }[] = [
  {
    what: "The Feedback button inside the product",
    howLong: `For the first ${INTRO_MONTHS} months`,
  },
  {
    what: "The Truer Measure™ platform and dashboard",
    howLong: "For as long as you are a member",
  },
];

/**
 * The same offer in French, added 1 October 2026 with the /fr tree. Separate
 * exports rather than a locale-keyed rewrite of the ones above, so the English
 * pages that are live and selling are not touched to add a second language.
 * The NUMBERS are not duplicated: both languages read `prices`, INTRO_MONTHS
 * and FOUNDING_CAP from this same file, so they cannot quote different ones.
 */
export const offerFr = {
  offerNote:
    "Vous vous joignez tôt, donc vous obtenez un tarif de lancement et des façons de nous dire quoi bâtir ensuite : un bouton de rétroaction, et peut-être des appels privés.",
  cancellation:
    "Facturé chaque mois. Annulez en tout temps. Le mois que vous avez payé vous reste.",
  foundingIncludes: [
    {
      what: "Le bouton de rétroaction dans le produit",
      howLong: `Pour les ${INTRO_MONTHS} premiers mois`,
    },
    {
      what: "La plateforme et le tableau de bord La juste mesure",
      howLong: "Aussi longtemps que vous êtes membre",
    },
  ],
  scope: "un enfant",
};

/**
 * The FAQ. OFF THE PAGE since 30 September 2026, until Jolene decides what it
 * says. The price answers were brought in line with the new offer the same
 * day so nothing here is stale when it returns; she has not reviewed them.
 */
export type Faq = { q: string; a: string; toConfirm?: boolean };

export const faqs: Faq[] = [
  {
    q: "What am I paying for?",
    a: `Access to A Truer Measure for ${PRICE_SCOPE}, at ${INTRO_LIST} a month for your first ${INTRO_MONTHS} months and ${STANDARD_LIST} a month after, plus applicable taxes: a place to bring together report cards, teacher comments, your own observations, projects and moments from beyond school, and to look at what they show together over time. Your membership continues for as long as you keep it.`,
  },
  {
    q: "What does being a founding family involve?",
    a: `You are joining early and helping shape what gets built. That means the Feedback button in the product for your first ${INTRO_MONTHS} months. Jolene reads what founding families send. Not every suggestion will be built, and this is not individual consulting.`,
  },
  {
    q: "How often can I get an updated report?",
    a: "Whenever you want. Add something new, a report card, a project, a photo, something a coach or a teacher said, and regenerate. There is no monthly allowance and nothing to pay for extra ones.",
  },
  {
    q: "Is this suitable if I only have a few records?",
    a: "Yes. You start with whatever you already have, even if that is one report card and a few photos. The account is meant to grow as your child does, so there is no amount you need to gather first.",
  },
  {
    q: "Can I take my child's record with me?",
    a: "Yes. You can ask for a copy in a portable format at any time, at no charge, by writing to privacy@truermeasure.com.",
  },
  {
    q: "Is the price per child or per family?",
    a: `${INTRO_LIST} a month covers ${PRICE_SCOPE}, and so does ${STANDARD_LIST} a month after your first ${INTRO_MONTHS} months.`,
  },
  {
    q: `What happens after my first ${INTRO_MONTHS} months?`,
    a: `Your next payment is at the standard price, ${STANDARD_LIST} a month plus applicable taxes, and so is every one after it. Nothing else changes and you do not have to do anything. We email you before it happens.`,
  },
  {
    q: "Does this include Premium Parents or Inner Circle?",
    a: "No. Those are separate, and joining as a founding family does not include either of them.",
  },
  {
    // Jolene's wording, 29 September 2026: cancel any time, but the month
    // already paid for is not refunded.
    //
    // There is no Stripe customer portal on this account, so a parent cannot
    // cancel herself and this must not imply a button that does not exist.
    // If a portal is ever configured, this answer should say so instead.
    q: "How does cancellation work?",
    a: "Email support@truermeasure.com and we cancel it. Your membership runs to the end of the month you have already paid for, and you are not billed after that. We do not refund part of a month.",
  },
  {
    // Taken from the policies Jolene has already written, in the app repo:
    //   app/legal/privacy-policy.md   section 9 (how long we keep things)
    //                                 section 10 (your rights)
    //   app/legal/terms-of-service.md section 5 (cancelling)
    //
    // Everything below is quoted from those, not invented here.
    //
    // The retention period was the one number missing. Jolene ruled it on
    // 29 September 2026: ONE YEAR after a membership ends, then deleted, with
    // notice first. privacy-policy.md section 9 in the app repo still reads
    // `[POST_TERM_RETENTION_PERIOD - founder decision]` and needs the same
    // number written into it, or the two documents will disagree.
    q: "What happens to my child's information if I cancel?",
    a: "Cancelling does not delete your child's record. We keep it for a year after your membership ends, and we tell you before we delete anything. At any time you can ask for a copy in a portable format, or ask us to delete it, in which case it is gone from our active systems within 30 days and from backups within seven days after that. Write to privacy@truermeasure.com and we answer within 30 days, at no charge.",
  },
];
