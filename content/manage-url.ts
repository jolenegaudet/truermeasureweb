/**
 * The Stripe customer portal: "Manage or cancel your membership".
 *
 * ── WHY THIS IS A MODULE OF ITS OWN ──────────────────────────────────────
 *
 * Her instruction, 5 December 2026: "Move MANAGE_URL into its own module so
 * content/founding-families.ts no longer reaches the browser."
 *
 * It lived in content/founding-families.ts, which also holds the paused
 * Founding Families offer and its prices. components/footer.tsx is a client
 * component and the footer is in the root layout, so every page in the site
 * imported this one string, and a JavaScript bundler cannot send one export
 * without the module it sits in. The whole file went to the browser on every
 * page, carrying six prices nobody had quoted since sales were paused:
 *
 *     CA$39 / CA$59      US$27 / US$42      EUR 23 / EUR 35
 *
 * Measured before the move: all six were in out/_next/static/chunks, fetchable
 * by anyone. Nothing rendered them. Her standing rule about this is already
 * written in content/app-prices.ts, about a different set of numbers: "A price
 * in a file anyone can fetch is a published price, whether or not a page
 * renders it."
 *
 * One string in its own file fixes it, and the fix is structural rather than a
 * promise: the footer can no longer reach the offer file at all.
 *
 * ── THE LINK ─────────────────────────────────────────────────────────────
 *
 * Unchanged, and deliberately not touched by this move. It is the live Stripe
 * customer portal where a member signs in with the email they paid with and
 * Stripe emails them a one-time code. Online cancellation is required for an
 * online sign-up (California Bus. & Prof. Code 17602(d)), which is why this is
 * in the footer of every page and not only at checkout. The live Terms,
 * section 4, name it.
 */
export const MANAGE_URL =
  "https://billing.stripe.com/p/login/eVq00igzb9Zj6Qz5k4e7m00";
