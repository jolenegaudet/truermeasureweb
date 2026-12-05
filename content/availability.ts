/**
 * WHERE TRUER MEASURE IS OPEN, and the three things this site stops showing
 * while Québec and the European Union are closed.
 *
 * Her instruction, 5 December 2026: "The app refuses sign-ups from Québec and
 * from European Union countries after the 'where you live' step, but this
 * marketing site shows euro prices and an EU withdrawal form. Fix the mismatch
 * on this site: hide the euro price and the EU withdrawal link (/withdraw)
 * from navigation, the price card and the footer for now. Don't delete the
 * pages or code; just stop showing them."
 *
 * So nothing here is deleted. The euro amount, the VAT wording, the withdrawal
 * pages, the withdrawal form and its function are all intact, and two booleans
 * decide whether a visitor meets them. The day either region opens, flip the
 * boolean and the page comes back whole.
 *
 * ── WHY ONE FILE ──────────────────────────────────────────────────────────
 *
 * Because the mismatch she is describing was spread across five places that
 * had no reason to know about each other: a price list, a stylesheet, a
 * footer, a plan card and a build check. Whoever opens the EU should not have
 * to find all five. They are all keyed off this file now.
 *
 * ── WHAT WAS ALREADY TRUE, AND WHAT WAS NOT ───────────────────────────────
 *
 * Half of the currency half was already handled, and it is worth knowing which
 * half. Her decision of 9 November 2026 made the euro area read US dollars:
 * content/currency-map.ts returns "USD" for every EUROZONE country, for this
 * exact reason, so no visitor in France or Germany has been shown a euro price
 * since. What remained was that the euro amount was still IN the page, in the
 * HTML of every build, shown by a stylesheet rule keyed to an attribute
 * nothing sets any more. A published price is published whether or not a rule
 * reveals it, so it comes out.
 *
 * The withdrawal link was not handled at all. It was in the footer of every
 * page, in both languages, since the day the footer was written.
 */
import type { Locale } from "@/content/i18n";

/**
 * Whether the euro amount is built into the page at all.
 *
 * False since 5 December 2026. content/app-prices.ts reads this and leaves the
 * EUR row out of what the pages hand the card, so no euro figure reaches the
 * HTML, the React payload or any JavaScript chunk. The figure itself is kept
 * in that file beside the other two.
 *
 * Her amounts of 29 October are unchanged and the euro one is not withdrawn as
 * a price: €47 is still what a European parent would pay the day the EU opens.
 * This only stops quoting it to somebody who cannot buy it.
 */
export const SHOW_EURO_PRICE = false;

/**
 * Whether the footer carries the EU withdrawal link.
 *
 * False since 5 December 2026. The pages stay: /withdraw and /fr/withdraw are
 * still built, still answer 200 and still carry the working form. They are
 * simply not linked from anywhere, which is what she asked for.
 *
 * ── READ THIS BEFORE SETTING IT TRUE OR LEAVING IT FALSE ──────────────────
 *
 * The live Terms, section 14, name that link: the right of withdrawal is
 * exercised with "Withdraw from contract here (the link at the bottom of every
 * page of truermeasure.com), or email support@truermeasure.com". With this
 * false, the first of those two routes is not there, and the document still
 * says it is.
 *
 * Three things make that a flag rather than a fault, and the third is the one
 * that matters:
 *
 *  1. The email route in the same sentence still works, and support@ is live:
 *     components/withdrawal-form.tsx already gives it to a parent whose form
 *     fails.
 *  2. Sign-up refuses the EU after the "where you live" step, so no new EU
 *     subscription can start, and the fourteen days can no longer begin.
 *  3. An EU subscriber who joined BEFORE that refusal existed, and whose
 *     fourteen days are still running, would be inside the window right now
 *     with the named link gone. Nothing in this repository can tell whether
 *     such a person exists; that answer is in Stripe. It was raised with her
 *     when this went in.
 *
 * The Terms are hers and she instructed that the file be left alone, so this
 * code does not touch them.
 */
export const SHOW_EU_WITHDRAWAL = false;

/** Where a parent in a closed region writes. Live, and already on the site in
 *  components/withdrawal-form.tsx and the Terms. */
export const SUPPORT_EMAIL = "support@truermeasure.com";

/** The subject line, her wording, one line for both languages. */
export const JOIN_SUBJECT =
  "Let me know when Truer Measure opens in Québec or the EU";

/**
 * The mailto for "Join the list".
 *
 * A mailto and not a form, her instruction: "Don't use or build a waitlist
 * form." Nothing is collected by this site, no function runs, and no record is
 * created anywhere: the parent's own mail client opens with the subject
 * filled, and what arrives is an ordinary email in the support inbox. That is
 * also why there is no consent line to write.
 *
 * The subject is percent-encoded because it carries the é in Québec. Built
 * once, at module scope, so the same string is in every page.
 */
export const JOIN_HREF = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
  JOIN_SUBJECT,
)}`;

/**
 * The line near the plans, her wording of 5 December 2026, given exactly:
 *
 *   EN  "Not yet available in Québec or the European Union. Join the list."
 *   FR  "Pas encore offert au Québec ni dans l'Union européenne.
 *        Joignez la liste."
 *
 * Split in two because the second sentence is the link and the first is not.
 * `lead` ends in its own full stop; `join` has none, and the card prints one
 * after the link, so the sentence closes outside the underline.
 *
 * It states what is closed and nothing about what is open. Checked across
 * every rendered page on 5 December 2026 before this went in: nothing on this
 * site claims availability anywhere, in either language, so there is no
 * matching claim to correct. The one page that still addresses EU members is
 * /withdraw itself, which is now unlinked.
 */
export const notYetAvailable: Record<Locale, { lead: string; join: string }> = {
  en: {
    lead: "Not yet available in Québec or the European Union.",
    join: "Join the list",
  },
  fr: {
    lead: "Pas encore offert au Québec ni dans l’Union européenne.",
    join: "Joignez la liste",
  },
};
