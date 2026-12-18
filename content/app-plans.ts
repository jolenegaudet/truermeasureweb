/**
 * THE APP OFFER: one product, two plans.
 *
 * Her brief, 28 October 2026, replaced the single "Clarity" card (which had
 * carried the sales-paused message since 2 October) with one product presented
 * as two plans: School · Free and School & Life · Paid.
 *
 * ── WHERE THIS COPY COMES FROM ─────────────────────────────────────────────
 *
 * The customer app is `prototype/.worktrees/launch` (branch `launch`), not the
 * `app/` platform and not the prototype's `main`. It is the branch she runs on
 * her own computer (launch-local/start.ps1) and the one whose last commit is a
 * Stripe test-mode walkthrough, 17/17, 28 October 2026.
 *
 * Her own approved words are reused verbatim wherever they exist, and they are
 * marked below. Three sources, all in that worktree:
 *
 *   js/config.js  onboarding.choose.school / .full   her plan copy, 23 Oct 2026
 *   js/config.js  plan.offer.free / .full            "Only what the app does
 *                                                     today", in her words
 *   js/config.js  plan.terms.cancel                  the cancel sentence,
 *                                                     20 Oct 2026
 *
 * Nothing here describes a feature the customer app does not have today. The
 * checks in scripts/check-app-claims.mjs hold this file to that.
 *
 * ── WHAT IS DELIBERATELY ABSENT ───────────────────────────────────────────
 *
 * Yearly reports, pages for the child, Build my résumé and growth bars. All
 * four work in the demo and all four are hidden from a signed-in account:
 *
 *   js/account.js:17
 *   const DEFERRED = ['annual', 'resume', 'childPage', 'growthBars'];
 *   // Not part of the first paid release (the founder, 13 October 2026).
 *
 * Her brief asked for them to be checked before being described, and to be
 * omitted if unavailable. They are unavailable to a customer, so they are not
 * on the page. See docs/app-claims-2026-10-28.md.
 *
 * ── PRICE ──────────────────────────────────────────────────────────────────
 *
 * No amount. The app itself has none: `plan.prices` is `{ monthly: '',
 * schoolYear: '' }`, with her note "Prices are open (13 October 2026): shown
 * only when set. Never a live price without her go-ahead." The billing shape
 * (monthly, cancel any time) is on the page because her brief asked for it;
 * the amount is not, and `SHOW_PRICES` below keeps every amount off anything
 * built without the flag that says she has approved them.
 */

import type { Locale } from "@/content/i18n";
import type { CurrencyCode } from "@/components/currency-toggle";

/**
 * THE AMOUNTS ARE NOT IN THIS FILE.
 *
 * They are in content/app-prices.ts, which no client component imports, for
 * the reason set out there: this module is imported by the card, the card is a
 * client component, and anything declared here ships in a JavaScript chunk
 * whatever a build-time flag says. Her prices are unapproved, so they may not
 * ship. The flag below still gates everything else.
 *
 * The app agrees that no price is set: `plan.prices` in the customer app is
 * still `{ monthly: '', schoolYear: '' }`, so no checkout can open for a price
 * nobody has approved. Nothing in this file touches Stripe.
 */

/**
 * Whether the amounts may be shown at all.
 *
 * Her brief: "the dollar amount remains unapproved" and "Keep any unapproved
 * price placeholder confined to the local preview."
 *
 * `process.env.NEXT_PUBLIC_*` is inlined at build time, so with neither
 * variable set (Netlify today, and every ordinary `npm run build`) this is
 * false and no amount exists in the exported HTML at all. It is not hidden
 * with CSS, it is absent. To see them locally:
 *
 *   NEXT_PUBLIC_TM_PRICE_PREVIEW=1 npm run dev
 *
 * ── TWO VARIABLE NAMES, ONE GATE (2 November 2026) ────────────────────────
 *
 * `NEXT_PUBLIC_TM_PRICE_PREVIEW` is the local switch this file has carried
 * since 28 October, and every preview build and screenshot she has approved
 * was made with it. `NEXT_PUBLIC_TM_PRICES_APPROVED` is the same switch under
 * the name it takes in Netlify at launch, and it exists because a production
 * environment variable called PREVIEW is the kind of thing somebody deletes as
 * leftover configuration. Deleting this one would take the prices off the live
 * page, drop the before-paint script, and send every button back to the demo,
 * silently and with a passing build. Either name set to "1" shows the prices.
 *
 * Nothing else differs between the preview and the launch build. That is
 * deliberate: what she approves locally is what ships.
 *
 * ── WHAT THIS DOES NOT TURN ON ────────────────────────────────────────────
 *
 * The `?tm-country=` override, which used to ride along on the same flag. It
 * now has COUNTRY_OVERRIDE below, because the launch build sets this one and
 * would otherwise have carried a public way to be shown another country's
 * price.
 */
export const SHOW_PRICES =
  process.env.NEXT_PUBLIC_TM_PRICES_APPROVED === "1" ||
  process.env.NEXT_PUBLIC_TM_PRICE_PREVIEW === "1";

/**
 * The local country override, which must never be set in Netlify.
 *
 * It is the `?tm-country=FR` facility in app/layout.tsx: a way to read the page
 * as another country would see it without deploying. Until 2 November it was
 * gated on the price preview, on the reasoning that the price preview "cannot
 * exist in a build that could be published". Preparing the launch build is
 * exactly what breaks that reasoning, because the launch build sets the price
 * flag. So it has its own variable, it is off unless asked for, and
 * scripts/check-launch-build.mjs fails the build if `tm-country` appears in the
 * exported HTML.
 *
 *   NEXT_PUBLIC_TM_PRICE_PREVIEW=1 NEXT_PUBLIC_TM_COUNTRY_OVERRIDE=1 npm run dev
 *
 * On a deployed host the override does nothing anyway: it only acts when
 * `data-tm-currency` is absent, and the edge function has already set it. The
 * reason to keep it out is that it is a preview facility, not that it would
 * win.
 */
export const COUNTRY_OVERRIDE =
  process.env.NEXT_PUBLIC_TM_COUNTRY_OVERRIDE === "1";

/**
 * Monthly or yearly, with 10% off the yearly (her brief, 29 October 2026).
 *
 * The app already does this: `server/billing.js` keeps
 * `{ month: TM_STRIPE_PRICE_MONTHLY, year: TM_STRIPE_PRICE_YEARLY }`, offers
 * whichever exist, and takes `{ interval }` at checkout. Its own note sets the
 * rule this page has to honour: "a checkout is never opened for a price the
 * parent has not been shown." So the yearly figure below must be the yearly
 * figure in Stripe, to the cent.
 *
 * 10% off is a second Stripe price, not a coupon. `TM_STRIPE_INTRO_COUPON`
 * exists but applies once to a first subscription, which is a different thing
 * from a standing yearly rate.
 *
 * Note for the app: the deferred feature named 'annual' in `js/account.js` is
 * the yearly *report*, not yearly *billing*. Checked on 29 October 2026, so
 * offering a yearly subscription claims nothing that is hidden from accounts.
 */
export type BillingInterval = "month" | "year";
export const YEARLY_DISCOUNT = 0.1;
export const DEFAULT_INTERVAL: BillingInterval = "month";

/** The yearly amount: twelve months, less 10%. 47 a month gives 507.60 a year. */
export function yearlyAmount(monthly: number): number {
  return Math.round(monthly * 12 * (1 - YEARLY_DISCOUNT) * 100) / 100;
}

/** What a yearly subscription works out to each month. 507.60 gives 42.30. */
export function monthlyEquivalent(monthly: number): number {
  return Math.round((yearlyAmount(monthly) / 12) * 100) / 100;
}

/** What a year of monthly billing costs, less the yearly price. */
export function yearlySaving(monthly: number): number {
  return Math.round((monthly * 12 - yearlyAmount(monthly)) * 100) / 100;
}

/** Two decimals only when there are cents: 47, and 507.60. */
export function money(symbol: string, amount: number): string {
  return symbol + (Number.isInteger(amount) ? String(amount) : amount.toFixed(2));
}

/**
 * What a button sends when the page carries no currency attribute.
 *
 * USD since 4 November 2026, matching CURRENCY_WHEN_UNKNOWN in
 * content/currency-map.ts, which is what the visitor is reading. The two must
 * never disagree: the amount on the page and the currency in the link are the
 * same promise. Her rule that day: "autre pays ou localisation inconnue → USD",
 * in both languages. It was CAD before.
 *
 * CAD still leads APP_CURRENCY_ORDER below, because that is the order amounts
 * are listed in, not what an unplaceable visitor is charged.
 */
export const DEFAULT_CURRENCY: CurrencyCode = "USD";
export const APP_CURRENCY_ORDER: CurrencyCode[] = ["CAD", "USD", "EUR"];

/**
 * The published demo. Verified HTTP 200 on 28 October 2026.
 *
 * Every button in this section points here, because the customer app is not
 * published: her brief of 28 October, "use working demo destinations for the
 * current buttons. Make availability clear."
 *
 * How that is made clear changed on 1 November 2026. The boxed paragraph that
 * said the app was not open to families, and the "Be the first to know" button
 * inside it, came off at her instruction, which also said: "conserve une
 * indication discrète près des boutons précisant qu'ils ouvrent encore le
 * démo." So what remains is `demoNote` under each button, plus `demoOnly`
 * under the cards. Those two lines are now the only thing standing between a
 * parent and the belief that these buttons register them, which is why they
 * stay until the buttons point at the real app. Her brief for that day is
 * explicit that they may then go: "L'indication concernant le démo pourra
 * alors disparaître."
 *
 * The Kit signup's copy inside this section was removed then. The signup
 * itself came off the site entirely on 9 November 2026, when the product
 * launched and "be the first to know" stopped being true. Her decision the
 * same day: "The site does not need an email sign up for now. The paid option
 * was the goal." The list, the tag and netlify/functions/kit-subscribe.ts are
 * all intact and nothing on the site opens them. Do not add one back
 * unprompted; she is weighing a newsletter or a low-ticket offer separately.
 */
export const DEMO_URL = "https://demo.truermeasure.com/";

/**
 * WHERE THE BUTTONS GO, and why they do not go to registration yet.
 *
 * Her brief, 28 October 2026: "Prepare both buttons to use the real customer
 * app's registration flow when the landing-page update is published. Use the
 * actual production app URL and existing supported routes... If the production
 * destination is not ready, identify exactly what remains to connect. Don't
 * invent a URL."
 *
 * ── THE PRODUCTION APP DOES NOT EXIST ─────────────────────────────────────
 *
 * Not "is not finished". Has never been created. From the customer app's own
 * deploy script, prototype/.worktrees/launch/deploy/azure-accounts.sh:
 *
 *   # NOT RUN YET. Creating these resources costs money every month and holds
 *   # real families' records: it waits for the founder's authorization.
 *   # To create them, run with TM_CONFIRM_CREATE=yes.
 *
 * and, if anyone runs it without that:
 *
 *   "The production resources don't exist. Creating them needs the founder's
 *    go-ahead: run with TM_CONFIRM_CREATE=yes."
 *
 * The host it WOULD create is truermeasure-app.azurewebsites.net (the script's
 * default `TM_APP`), overridable with TM_PUBLIC_URL. Checked on 28 October
 * 2026: that name does not resolve. It is therefore not a URL, it is a guess
 * about a future one, and her brief says not to invent one.
 *
 * demo.truermeasure.com is live and is NOT a substitute: the demo runs with
 * TM_ACCOUNTS unset, so, in its own README's words, "the site serves the demo,
 * never an account". Nobody can register there.
 *
 * So `url` stays null, the buttons keep going to the demo, and each one says
 * so underneath. Set `url` and every button switches over; nothing else needs
 * editing.
 *
 * ── WHAT REMAINS TO CONNECT ───────────────────────────────────────────────
 *
 *  1. Her authorization to create the production resources, then
 *     `TM_CONFIRM_CREATE=yes bash deploy/azure-accounts.sh` (resource group,
 *     App Service plan, Postgres 16 and web app, Canada Central). This starts
 *     a monthly bill.
 *  2. The secrets the script reads from the workspace .secrets folder:
 *     anthropic.env (ANTHROPIC_API_KEY) and launch.env (STRIPE_SECRET_KEY,
 *     STRIPE_WEBHOOK_SECRET, the Stripe price ids, GRAPH_* for sending email,
 *     SERVICE_EMAIL_SENDER, TM_OPS_EMAIL).
 *  3. The public hostname: the azurewebsites default, or a custom one through
 *     TM_PUBLIC_URL with a CNAME and a managed certificate, the way
 *     demo.truermeasure.com was set up on 20 October.
 *  4. A real price. The app's `plan.prices` is still empty, and live payments
 *     additionally need TM_ALLOW_LIVE_PAYMENTS=1, which the deploy script
 *     describes as the founder's switch to give.
 *
 * ── CARRYING THE PLAN INTO REGISTRATION ───────────────────────────────────
 *
 * Her brief: "Where supported, carry the selected plan into registration."
 *
 * It was not supported, and `planParam` was false from 28 October to
 * 11 November 2026 for that reason: the app read exactly two query parameters,
 * `?checkout=done|cancelled` (js/account.js) and `?code=` for an invite
 * (js/ai.js), plus the currency pair below. The plan is chosen inside
 * onboarding, on the "How do you want to start with {name}?" screen, after the
 * child's name.
 *
 * HER INSTRUCTION OF 11 NOVEMBER 2026 turns it on anyway: "add the chosen plan
 * to each button's app link: the 'School and Life' button adds &plan=life, and
 * the 'School only' button adds &plan=school. Keep currency and billing as they
 * are." So the links now name the plan, and her two words are the values, which
 * is why the paid plan travels as `life` and not as `full`: `full` is this
 * file's internal key for that card, `life` is what she asked the link to say.
 * PLAN_PARAM below is the one place the two are mapped to each other.
 *
 * WHAT THE APP DOES WITH IT. Nothing, as far as anything here can verify: the
 * last confirmation from the app session, 3 November 2026, was that it reads
 * currency, billing and the signed stamp, and ignores unknown parameters. An
 * ignored parameter is harmless, not wrong, and the link is the only place a
 * website can put the choice; if the app later learns to read it, the website
 * side is already done. What it must not become is a claim: nothing on the page
 * tells a parent the button has chosen their plan for them, because onboarding
 * still asks.
 *
 * It goes on LAST, after currency and billing, which is the order she wrote and
 * the order a reader of the address bar will see.
 *
 * ── THE VERIFIED ROUTE, confirmed with the app session on 29 October ──────
 *
 * Her brief: "Prepare the app buttons to use the verified customer-app
 * registration routes… Do not substitute demo links or invent a production
 * URL." The route, in the app session's words rather than my reading of the
 * code:
 *
 *   - There is no separate registration path. A new parent lands on `/`, the
 *     app's welcome, and presses "Start with my child", which opens the email
 *     sign-in sheet. Sign-up and sign-in are the same emailed link, and the
 *     plan is chosen inside onboarding after the child's details.
 *   - On `/` the app accepts `currency=CAD|USD|EUR` and `billing=month|year`.
 *     Both are read only in account mode, kept in localStorage so the emailed
 *     sign-in link still has them, and removed from the address bar. Unknown
 *     values are ignored.
 *   - `?checkout=` is Stripe's own return parameter and `?code=` is an old
 *     demo invite code. The website must never send either.
 *   - No production host exists. deploy/azure-accounts.sh has never been run,
 *     launch.env does not exist, and the only running instance is her review
 *     copy on this computer.
 *
 * So `path` below is recorded and `url` stays null: the host is the single
 * missing piece, and setting it switches every button over. Until then the
 * buttons open the demo and say so underneath, which is the state her brief of
 * 28 October approved; nothing here invents a URL.
 */
/**
 * THE CURRENCY HANDOFF, and the only place its parameter names are written.
 *
 * Her brief, 29 October 2026: "the currency selected on the website reaches the
 * app and checkout, including a visitor's manual override."
 *
 * The site and the app are separate origins, so nothing in the browser is
 * shared between them: not localStorage, not sessionStorage, not a cookie. The
 * one thing that crosses is the link the parent clicks, so the choice travels
 * on it, as two parameters:
 *
 *   ?currency=CAD|USD|EUR    which of the three prices the parent was shown
 *   ?billing=month|year      which billing period was selected with it
 *
 * Both are stamped on from the same attribute that decides which price is on
 * screen (`data-tm-currency`, read by app/globals.css), so what travels is what
 * the parent read, a manual override included. These names are interpolated
 * into the inline script in app/layout.tsx rather than repeated there, so the
 * script and this file cannot drift apart.
 *
 * Absent parameters mean the app chooses for itself, and its own default has to
 * be CAD, because CAD is what a visitor with JavaScript off is shown here.
 *
 * What the app must do with them is docs/currency-handoff-2026-10-29.md.
 *
 * Confirmed by the app session on 3 November 2026, against its launch commit
 * 19903d2: the app reads exactly these two names, with exactly these values, at
 * exactly the route REGISTRATION.path names, and carries them through sign-in,
 * including a link opened on another device. So the handoff itself is settled on
 * both sides.
 *
 * AND THE CHARGE MATCHES WHAT WAS READ. Answered 3 November 2026. The 29 October
 * gap, where server/billing.js opened a Session with no currency and let Stripe
 * localise, closed in the app at 69d3f4a: handleCheckout now sends the carried
 * currency on every Session, refuses anything outside cad/usd/eur, refuses a
 * currency the price has no amount for, turns Stripe's adaptive pricing off so
 * its page cannot offer another, and returns 409 when the customer already paid
 * in a different one. One price per period carries all three as currency
 * options, so the amount comes from Stripe, never from this query string.
 *
 * Which is the right shape, because `?currency=` is advisory. A parent can edit
 * it in the address bar. What decides what she SEES here is the Netlify edge
 * function's country; what decides what she PAYS is the price id's currency
 * option. Editing the parameter changes which of the three amounts she is shown
 * on the app's confirmation sheet, and she then pays exactly that. All three are
 * 47 or 507.60, so no amount on this page can be contradicted by a charge.
 *
 * Verified in the sandbox across all three currencies and both periods, six
 * checkouts, 29 October (app commit f432dbc). LIVE CHARGING IS UNTESTED: no live
 * purchase has been made, and it cannot be until her release decision.
 */
export const HANDOFF = {
  currency: "currency",
  interval: "billing",
} as const;

/**
 * The plan parameter, and the two words that travel in it.
 *
 * Her instruction of 11 November 2026 gave the values, not just the idea:
 * `plan=life` on the School and Life button, `plan=school` on the School only
 * button. The keys on the left are this file's own, used by `planHref` and the
 * two cards in components/plan-cards.tsx; the strings on the right are the ones
 * a parent can read in the address bar.
 *
 * They differ on purpose for the paid plan. `full` is what the card has been
 * called in this codebase since 28 October, and renaming it would touch the
 * cards, the checks and the app's own vocabulary for no gain. `life` is her
 * word, and the link is hers. Change either side here and nowhere else;
 * scripts/check-launch-build.mjs reads these values out of this block, so a
 * build whose buttons carry something different fails.
 */
export const PLAN_PARAM = {
  school: "school",
  full: "life",
} as const;

/** The query-string name itself, kept beside the values it takes. */
export const PLAN_PARAM_NAME = "plan";

/**
 * The customer app's host, when there is one: the single value that connects
 * this page to registration.
 *
 * Set it and every button switches from the demo to the app, both demo labels
 * disappear (`demoNote` under each button, `demoOnly` under the cards), and the
 * links start carrying `?currency=` and `?billing=`. Nothing else has to be
 * edited, and no copy changes: that is the prepared removal her brief of
 * 1 November asked for. Leave it unset and the page stays exactly as she is
 * reviewing it.
 *
 *   NEXT_PUBLIC_TM_APP_URL=https://app.example.com
 *
 * Confirmed with the app session on 2 November 2026, against the launch branch
 * at e44b1f0: the production app still does not exist. `az group exists -n
 * truermeasure-prod-rg` is false, deploy/azure-accounts.sh has never been run,
 * and creating it needs her separate approval, which she has not given. The
 * host will be TM_PUBLIC_URL if set, otherwise the Azure default; the planned
 * app.truermeasure.com is not configured anywhere yet. So this stays unset, and
 * the buttons keep opening the demo and saying so.
 *
 * STILL GATED ON THE PRICES. With SHOW_PRICES false, which is Netlify today and
 * every ordinary build, this is the empty string whatever else is set, so no
 * build that could be published can point a button at registration while the
 * amounts beside that button are unapproved. The two go live together or not at
 * all.
 */
const APP_HOST = SHOW_PRICES
  ? (process.env.NEXT_PUBLIC_TM_APP_URL || "").trim()
  : "";

export const REGISTRATION: {
  /** The customer app's host. Null until the production app is created. */
  url: string | null;
  /** The route a new parent lands on, verified with the app session. */
  path: string;
  /**
   * Whether the link names the plan. True since her instruction of 11 November
   * 2026; the values are PLAN_PARAM above.
   *
   * It was false before that, because the app asks School or School & Life in
   * its own onboarding and the app session confirmed on 3 November 2026 that it
   * reads no plan parameter. Her instruction is for the link to carry the
   * choice regardless, which it now does, after currency and billing.
   *
   * Currency and billing only pre-set what a parent sees if they later choose
   * School & Life, so sending both on the free button is correct, not a leak.
   */
  planParam: boolean;
  /** Whether the destination understands ?currency= and ?billing=. */
  currencyParam: boolean;
} = {
  url: APP_HOST || null,
  path: "/",
  planParam: true,
  currencyParam: true,
};

/** Where a plan's button actually points today. */
export function planHref(
  plan: "school" | "full",
  carry?: { currency?: CurrencyCode; interval?: BillingInterval },
): string {
  if (!REGISTRATION.url) return DEMO_URL;
  let url: URL;
  try {
    url = new URL(REGISTRATION.path, REGISTRATION.url);
  } catch {
    return REGISTRATION.url;
  }
  if (REGISTRATION.currencyParam) {
    if (carry?.currency) url.searchParams.set(HANDOFF.currency, carry.currency);
    if (carry?.interval) url.searchParams.set(HANDOFF.interval, carry.interval);
  }
  /* Last, after currency and billing: her instruction of 11 November 2026 wrote
     it as "&plan=life", and the click-time stamp in app/layout.tsx re-sets the
     two parameters it owns in place, so this stays where it is put. */
  if (REGISTRATION.planParam) {
    url.searchParams.set(PLAN_PARAM_NAME, PLAN_PARAM[plan]);
  }
  return url.toString();
}

/** True while the buttons still lead to the demo rather than registration. */
export const GOES_TO_DEMO = REGISTRATION.url === null;

/**
 * Whether a link should carry the choice: only when it actually leads to the
 * app. The demo ignores both parameters, and a parent who opens it should not
 * be handed a URL with billing in it.
 */
export const CARRIES_CHOICE = !GOES_TO_DEMO && REGISTRATION.currencyParam;

type AppPlans = {
  /** "Start with Clarity", above the cards on the home page in both
   *  languages. It is the first of the three labels that name the parts of
   *  that page, before "Continue with Community." and "Grow with Proximity."
   *  The product pages do not show it (PlanCards, `showEyebrow`). */
  sectionEyebrow: string;
  /**
   * RETIRED 9 November 2026. Nothing renders this.
   *
   * It was "See what grades don't show.", centred under the eyebrow above both
   * cards. It is now `paid.promise`, on the School & Life card, because the
   * free plan cannot keep that promise and a line over both cards reads as
   * covering both.
   *
   * KEPT, not deleted: it is her sentence and it still exists verbatim one
   * field below. Delete it once it is clear no band is coming back here.
   */
  sectionHeading: string;
  /** Under each button, because a button label is the wrong place for it. */
  demoNote: string;
  /**
   * Named beside the demo links: in the demo, not in the app at launch.
   *
   * RETIRED 8 December 2026. Nothing renders it. It existed to stop a parent
   * coming back from the demo expecting a yearly report, and her instruction
   * that day removed the invitation to the demo itself: "any sentence that
   * invites parents to the demo (for example 'La démo montre aussi…')". With
   * nowhere on the site sending anyone to the demo, a sentence correcting what
   * the demo shows is an advertisement for it.
   *
   * It stays in this file for a second reason beyond keeping her words:
   * scripts/check-app-claims.mjs strips `demoOnly:` before matching deferred
   * features, and this is the one string whose job is to say a feature is NOT
   * in the app. Renaming it would make its four feature names look like claims.
   */
  demoOnly: string;
  /**
   * The app's language, under the two cards. Her wording, 5 December 2026,
   * given exactly and used exactly in both languages.
   *
   * WHY IT IS HERE AT ALL. The website is bilingual and the app is not, so a
   * parent who read every word of /fr in French could reach an English-only
   * app without one line of warning. Nothing on the site has ever said which
   * language the app is in, in either direction: checked across every rendered
   * page on 5 December 2026, and this is the first sentence on the subject.
   *
   * WHAT IT DOES NOT SAY, her instruction the same day: "Do NOT say anything
   * about whether French report cards are supported or not; I'll add that
   * sentence later once I've confirmed it." So this is about the interface and
   * nothing else. Do not extend it to what the app can read, what language a
   * reading comes back in, or what happens to a French bulletin. Those are
   * three different questions and she is confirming them separately.
   *
   * The app repo has its own note about an announcement bar for the same fact,
   * for whenever that interface exists. This sentence is the website's half.
   */
  englishOnly: string;
  /**
   * What happens to a French report card, directly under `englishOnly`. Her
   * wording, 5 December 2026, given exactly and used exactly.
   *
   * She confirmed the behaviour that day, which is what the previous sentence
   * was deliberately silent about: "the app reads French report cards, and the
   * explanation comes back in English for now."
   *
   * TWO FACTS, AND THE SECOND ONE IS THE POINT. Accepting the document and
   * answering in the parent's language are different promises, and only the
   * first is kept today. Saying so here is what makes the French card's second
   * bullet readable: "Recevez une explication en mots simples" is a promise
   * about output, in French, with no language named, and on its own a French
   * parent reads it as a French explanation. Her instruction is to leave that
   * bullet alone, so this line is where the answer lives. Do not quietly
   * reword the bullet to say it instead.
   *
   * "FOR NOW" IS LOAD-BEARING. It is a statement about today, not a roadmap
   * promise, and it pairs with "A French version is coming" above it. The day
   * readings come back in French, this is the line that changes.
   */
  reportCardLanguage: string;
  /**
   * THE DIFFERENCE, one plain sentence per plan, side by side.
   *
   * Her instruction, 5 December 2026: "Make the free and paid plans easy to
   * tell apart. Give each plan one plain sentence and add a small side-by-side
   * comparison on the pricing section, mobile friendly", with both sentences
   * given:
   *
   *   School (free)         reads and explains report cards.
   *   School & Life (paid)  adds everyday moments, so you see strengths grow
   *                         over time.
   *
   * ── ONE ELEMENT, NOT TWO, which is the rest of her instruction ───────────
   *
   * "If the cards already list what the comparison shows, tell me what repeats
   * rather than stacking both." They do, in both cards and more than once
   * each, so a sentence on each card AND a comparison under them would have
   * said the same thing three times on one screen.
   *
   * So here the sentence and the comparison are the same object: two columns,
   * one sentence in each. The plan names are not repeated as strings; the
   * card reuses the eyebrows below, so a plan is renamed in one place. What
   * overlaps with the card bullets was reported to her rather than resolved by
   * cutting copy she approved.
   *
   * TWO COLUMNS AT EVERY WIDTH, phone included. A comparison that stacks into
   * one column on a phone has stopped comparing, and one sentence a side is
   * narrow but short, which is what her two conditions together ask for:
   * "mobile friendly" and "keep the phone view short".
   *
   * RETIRED 8 December 2026. Nothing renders it. A comparison needs two things
   * to compare and the pricing section now offers one, so the block came off
   * with the free card. Her two sentences are kept, for the same reason the
   * free block above is kept.
   */
  compare: { free: string; paid: string };
  /**
   * THE DEMO, linked on purpose from 5 December 2026.
   *
   * Her instruction: "Link the live demo at https://demo.truermeasure.com from
   * the main call-to-action area (for example a 'See a demo' button next to the
   * main buttons), on English and French pages. Add a short 'What you'll see'
   * section with a sample report and a few screenshots from the demo."
   *
   * ── THIS IS NOT THE OLD DEMO WIRING ──────────────────────────────────────
   *
   * Until 9 November the plan BUTTONS went to the demo, because the customer
   * app did not exist, and `demoNote` sat under each one saying so. That is
   * over: the buttons go to registration and this is a second, smaller action
   * beside them. `demoNote` must not come back on a launch build; it described
   * the buttons, and on a launch build it would be false about them. The build
   * check holds that.
   *
   * `demoOnly` is different and IS used here. It is her sentence naming the
   * four things the demo shows that the app does not give a customer at launch,
   * and linking the demo is exactly the situation it was written for: a parent
   * who clicks through should not come back expecting a yearly report. It had
   * been rendered nowhere since the buttons stopped going to the demo.
   */
  demo: {
    /**
     * The button beside the plan buttons.
     *
     * NOT NAMED `cta`, deliberately. scripts/check-launch-build.mjs harvests the
     * plan buttons' labels by matching `cta:` in this file, so a second field
     * with that name made this a fifth plan button: the check then compared the
     * wrong four labels and reported that it could not find both plan choices
     * on the French page. Keep plan-button labels the only `cta` here.
     *
     * RETIRED 8 December 2026. Nothing renders it. Her instruction: "No public
     * demo. Remove every 'See a demo' / 'Voir la démo' button and link to
     * demo.truermeasure.com." The demo itself keeps running and she shares it
     * directly when she chooses; what came off is every invitation to it from
     * this site. Her words are kept for the day she links it again.
     */
    button: string;
    /** The section heading, her words: "a short 'What you'll see' section". */
    seeHeading: string;
    /**
     * The captions under the four frames, in order: the sample report first,
     * then three screens.
     *
     * WHAT THESE MAY AND MAY NOT SAY. Every caption names something the app
     * gives a paying customer at launch, checked against the plan copy in this
     * file and against the app's own DEFERRED list. Nothing here says yearly
     * report, resume, a page for your child or growth since last year: those
     * four work in the demo and are hidden from a signed-in account, which is
     * what `demoOnly` under the section exists to say.
     *
     * They also contain no sample content of their own. Her instruction:
     * "Don't invent fake parent data." A caption describes the screen; the
     * screen's own data arrives with the screenshot, from the demo.
     */
    shots: string[];
    /**
     * The alt text for the four images, in the same order as `shots`.
     *
     * Her instruction, 5 December 2026: "Give each image a short, plain alt
     * text in its page's language that describes what it shows."
     *
     * THEY ARE NOT THE CAPTIONS AGAIN. A figure whose alt repeats its own
     * figcaption makes a screen reader say the same sentence twice in a row,
     * which is why alt was empty here until today. So each caption says what
     * the screen is FOR, in her voice, and each alt says what is ON it: the
     * panels, the fields, the buttons. Read one after the other they add up;
     * read alone, either one stands.
     *
     * EVERY ONE WAS WRITTEN FROM THE IMAGE, not from the caption and not from
     * memory of the demo. Nothing here describes a screen the app does not give
     * a paying customer, and nothing quotes the demo's fictional child: the
     * fiction line under the section covers what is in the pictures, and an alt
     * that repeated a made-up name would put it somewhere that line cannot
     * reach.
     *
     * DO NOT WRITE "Capture d'écran" IN THE FRENCH. It was the placeholder
     * marker while the frames were empty, and scripts/check-launch-build.mjs
     * still fails any build whose French product page contains it.
     */
    alts: string[];
    /**
     * Under the screenshots. Her sentence, 5 December 2026, after I raised that
     * the frames show the demo's fictional child with nothing on the page
     * saying so: image 1 carries the demo's own "Demo Child is fictional" note
     * in its sidebar, but it is tiny at that size, and the moment about Leo at
     * the park carries no label at all.
     *
     * It is not the same claim as `demoOnly` below it. That one is about
     * FEATURES, naming the four things the demo shows that the app does not
     * give a customer. This one is about the PEOPLE. A parent can believe the
     * features are real and still deserve to know the family is not.
     */
    fiction: string;
    /**
     * RETIRED 5 December 2026, hours after it went in. Nothing renders it.
     *
     * It was the marker inside each empty frame, "Screenshot coming", for the
     * case her instruction allowed: no browser was connected to this session,
     * so none of the four screens could be captured. She sent the four
     * screenshots the same day and the frames now hold them.
     *
     * Kept, not deleted, because the next screen she wants pictured will need
     * it again and because both languages are already written.
     */
    placeholder: string;
  };
  /**
   * What one subscription covers. Her decision of 29 October 2026: ONE CHILD,
   * replacing the per-account wording this file carried on 28 October. It sits
   * in the paid card's top group, beside the price, because it is part of
   * knowing what the price buys. Her brief also says not to invent how more
   * children would be bought, so nothing here does.
   */
  covers: string;
  /**
   * THE FREE CARD, RETIRED 8 December 2026. Nothing in this block is rendered.
   *
   * Her instruction: "One offer only. Remove the School card… Show School &
   * Life alone as the single offer… Remove any other site text that sends
   * parents to the free School plan."
   *
   * KEPT, NOT DELETED, like `sectionHeading` and the two list headings before
   * it. School is still a real plan: the live Terms give every child three free
   * months, the app still starts a child there, and `priceAfter` below is what
   * happens when a subscription ends. What changed is that the website no
   * longer offers it as a choice at the point of sale. If it comes back, it
   * comes back in her words rather than in words written again from memory.
   *
   * WHAT WENT WITH IT. The free card's four bullets are not lost: they moved
   * into the single card's list, because School & Life is everything in School
   * plus the rest, and a card that dropped them would have stopped saying the
   * product reads report cards at all. `plus` ("Everything in School, plus:")
   * came off at the same time, since it pointed at a card that is no longer
   * beside it.
   */
  free: {
    eyebrow: string;
    price: string;
    /**
     * "for 3 months", the qualifier beside the word Free.
     *
     * Added 5 December 2026 on her instruction: "make 'Free' (on this site) and
     * 'Free for 3 months' (in the app and terms) consistent: say 'Free for 3
     * months' wherever the School plan is described."
     *
     * She is correcting a real mismatch, not a wording preference. The live
     * Terms, section 1, say School is free for "three months from the day you
     * add a child, once for each child", and this card said "Free" with nothing
     * after it. A parent agreeing to those Terms was being shown a different
     * offer on the way in.
     *
     * IT IS A SEPARATE FIELD so the card can set it the way the paid card sets
     * "/ month": the amount large, the period small beside it. On screen the
     * line reads "Free for 3 months" either way, but at 36px in a 340px card
     * one string wraps after "for 3" and the two cards stop scanning alike.
     * Keep them in step: this pairs with `perMonth` on the other card.
     */
    priceNote: string;
    /**
     * The line under "Free for 3 months", 5 December 2026.
     *
     * Her words: "Under 'Free for 3 months', add one short line: 'For each
     * child, starting the day you add them.'" It closes the gap I flagged when
     * the three months went on the card: the Terms give them per child and
     * start the clock when a child is added, and a card that says three months
     * and stops can be read as three months for the household.
     *
     * Terms section 1, for whoever changes this: free for "three months from
     * the day you add a child, once for each child". Section 3 says the same
     * from the other side: "Each child can use School free for three months."
     */
    priceDetail: string;
    /**
     * WHAT HAPPENS WHEN THE THREE MONTHS END, under `priceDetail`. Her two
     * sentences, 5 December 2026, given exactly and used exactly.
     *
     * The card said when the free period starts and for whom, and stopped
     * there. A parent could reasonably read that as the record locking, or
     * disappearing, on day 91. It does neither, and the Terms have always said
     * so; this is the first time the offer says it.
     *
     * CHECKED AGAINST THE LIVE TERMS before it went on the page, the same way
     * the renewal and cancellation lines were. Section 1: "After those three
     * months, that child's record stays in your account for you to read and
     * export, and nothing new can be added until you start School & Life for
     * them." Section 4 repeats it from the other side, for a subscription that
     * ends, and section 7 again for a payment that fails. Her two sentences are
     * that paragraph in twenty words, with nothing added to it.
     *
     * THE FRENCH NAMES THE PLAN THE WAY /fr NAMES IT. She wrote "École et Vie"
     * and asked for "the French plan name exactly as the /fr pages already
     * write it", which is "École et vie", lowercase v, as in `paid.eyebrow` and
     * `paid.cta` below. One plan, one spelling, on one page.
     */
    priceAfter: string;
    /**
     * THAT SCHOOL ASKS FOR NO CARD, under the price. Her instruction,
     * 8 December 2026: "Keep free School as the quieter choice: free for 3
     * months, no card."
     *
     * It earns its line because the other card changed on the same day. School
     * & Life now opens with "7 days free", and a free week that takes a card is
     * a different offer from three free months that do not. Said on the free
     * card, the contrast is where a parent is choosing between the two; said
     * only on the paid one, it would read as a warning.
     *
     * The live Terms agree, section 1: "School is still free for three months
     * for each child, with no card."
     */
    noCard: string;
    /**
     * RETIRED 5 December 2026. Nothing renders this.
     *
     * It was the heading over the free card's four bullets: "Understand your
     * child's report cards." Her instruction, after I reported what the new
     * side-by-side block repeats: "Cut the two list headings." The block under
     * the cards now says the same thing in a place where both plans are
     * visible at once, and the bullets carry the detail a heading never did.
     *
     * KEPT, not deleted, like `sectionHeading` above and for the same reason:
     * these are her own words, from the app's onboarding (plan.choose.school,
     * 23 October 2026), and the app still shows them there. Delete this field
     * only once it is clear no heading is coming back to this card.
     */
    heading: string;
    includes: string[];
    /** Her sentence that the free plan takes report cards and nothing else. */
    only: string;
    /**
     * RETIRED 8 December 2026, with the rest of this block. Nothing renders it.
     *
     * NAMED `ctaRetired` AND NOT `cta`, which matters more than it looks:
     * scripts/check-launch-build.mjs harvests this file's `cta:` fields
     * positionally to find the plan buttons, and a retired one left under its
     * old name would still be harvested and would shift the real pair out of
     * position. That exact failure cost an afternoon on 5 December when a demo
     * button was called `cta`. One plan is offered now, so two labels are
     * harvested, and this is not one of them.
     */
    ctaRetired: string;
  };
  paid: {
    eyebrow: string;
    /**
     * The card's opening promise, under the plan name and above the price.
     *
     * Added 9 November 2026. It is the sentence that used to head the whole
     * section, over both cards: "See what grades don't show needs to be on
     * the … of the paid tier (School and Life) only." She is right that it was
     * in the wrong place. The free plan reads report cards and says so
     * ("Report cards only."), so a promise to show what grades do NOT show was
     * being made over a card that cannot keep it.
     *
     * It sits above the price on purpose, which is where she put it: it is the
     * reason to read the amount, so it comes before the amount.
     */
    promise: string;
    /**
     * "7 days free", directly above the amount. Her instruction, 8 December
     * 2026: "show '7 days free' on School & Life, followed by its current price
     * exactly as the site already shows it, plus 'plus applicable taxes, cancel
     * anytime.'"
     *
     * IT SITS WITH THE PRICE, not with the button, because it is the first
     * thing about the price: free first, then what it becomes. It renders only
     * when an approved amount renders, since "7 days free" with no price after
     * it states half an offer.
     *
     * THE PRICE ITSELF IS UNTOUCHED, which her instruction is explicit about:
     * the amount, the period and the yearly total still come from
     * content/app-prices.ts through the same helpers. Nothing here writes a
     * figure, and her "Don't write a literal placeholder like [price]" is met
     * by never putting the price in a sentence at all.
     *
     * The app agrees: the trial has been live since 8 December 2026, and the
     * sheet before the card says "Free for 7 days, then [price] plus applicable
     * taxes on [date]." The Terms, section 1, carry the same offer.
     */
    trialLead: string;
    /**
     * WHAT THE FREE WEEK ASKS FOR, directly under `trialLead`. Her words,
     * 8 December 2026, given exactly and used exactly in both languages.
     *
     * It closes the one gap left when "7 days free" went on the card: the card
     * said free, and said cancel anytime, and never said a card is taken or
     * when it is charged. The free card's "No card needed." carried the whole
     * contrast by implication, and an implication is not a disclosure.
     *
     * It goes between the lead and the amount because that is where she put it
     * ("right under '7 days free'"), and because the order then reads as one
     * offer: free for 7 days, here is what that costs you to start, here is the
     * price it becomes.
     *
     * The app says the same before the card is entered ("Free for 7 days, then
     * [price] plus applicable taxes on [date]"), and the live Terms say it in
     * section 1 and again in section 2.
     */
    trialTerms: string;
    /**
     * RETIRED 5 December 2026 with the free card's, same instruction. Nothing
     * renders this.
     *
     * It was "See what everyday moments show.", over the paid card's bullets.
     * The side-by-side block now makes that point against the free plan
     * instead of on its own, which is what she asked the comparison to do.
     *
     * Not to be confused with `promise` above it, which is still on the card,
     * at the top, over the price: "See what grades don't show." That one is
     * the reason to read the amount and it stays.
     */
    heading: string;
    /**
     * RETIRED 8 December 2026. Nothing renders it.
     *
     * "Everything in School, plus:" headed the paid bullets while the free card
     * stood beside them. With one offer on the page there is no School card to
     * point at, so the line asked a parent to hold in mind a plan the page no
     * longer shows. The free card's four bullets moved into this list instead,
     * which says the same thing by showing it.
     */
    plus: string;
    includes: string[];
    tagline: string;
    cta: string;
    billing: string;
    cancel: string;
    /**
     * HOW TO CANCEL, under the paid button. Her line, 5 December 2026:
     * "One plain line on cancelling: you can cancel any time in the app under
     * Settings, or by emailing support@truermeasure.com, and access lasts to
     * the end of the period you paid for."
     *
     * NOT THE SAME FIELD AS `cancel` ABOVE, and the difference matters. That
     * one is her sentence of 20 October, which the APP shows on the purchase
     * confirmation sheet; it is kept in this file for whoever wires these
     * buttons and has never been rendered on the website. This one is for the
     * website, and it is the first time the pricing section says how to cancel
     * at all.
     *
     * CHECKED AGAINST THE LIVE TERMS before it went on the page, because a
     * sales page promising a cancellation route the contract does not give is
     * the worst kind of wrong. Terms section 4 says both routes in her order:
     * "Cancel online at any time, in the app: open Settings and choose Cancel
     * School & Life for that child… You can also cancel by emailing
     * support@truermeasure.com", and "School & Life continues for that child
     * until the end of the billing period you have already paid for."
     *
     * NO REFUND WORDING, her instruction the same day: "Do NOT add any refund
     * wording; the refund sentence is deliberately left out until a lawyer
     * provides it." The Terms' own "We do not refund part of a billing period"
     * is deliberately not repeated here. Do not add it.
     */
    cancelLine: string;
    /**
     * Beside the price: that it renews by itself. Her sentence, 5 December
     * 2026, given exactly.
     *
     * CHECKED AGAINST THE LIVE TERMS before it went on the page, because a
     * price card that is silent about renewal is the kind of silence a
     * regulator reads as a dark pattern. Terms section 2: "Your School & Life
     * subscription renews automatically at the start of each billing period,
     * monthly or yearly, and your card is charged again unless you cancel
     * first." Her line is that sentence in nine words.
     *
     * IT GOES WITH THE PRICE, NOT WITH THE CANCEL LINE under the button. A
     * parent decides at the amount, and "47 a month" and "it will keep
     * charging" are one fact, not two. `cancelLine` then says how to stop,
     * which is the next question and not the same one.
     *
     * NOTHING ABOUT REMINDERS. The Terms give one before a yearly renewal and
     * none before a monthly one; that is a real difference and it is not
     * something to compress into a note beside a price. It stays where a
     * parent reads it in full.
     */
    renews: string;
  };
  perMonth: string;
  perYear: string;
  /** The billing-period selector's visible label. */
  intervalLabel: string;
  monthlyWord: string;
  yearlyWord: string;
  /** Under a yearly amount: what it comes to monthly, and what it saves. */
  yearlyNote: (monthly: string, saved: string) => string;
  /**
   * Under a MONTHLY amount: the same subscription's yearly total.
   *
   * Added 5 December 2026 on her instruction: "Show the yearly total using the
   * site's existing computed price (currently about CA$507.60 a year). Don't
   * hardcode a second copy of any price; reuse whatever the page already uses
   * for each currency."
   *
   * So it takes the total as an argument and states no figure of its own. The
   * caller builds it with `money(symbol, yearlyAmount(amount))`, the same two
   * functions the yearly view has always used, on the same `amount` from
   * content/app-prices.ts. There is one price per currency in this codebase and
   * this does not make a second one: change the 47 and this line follows.
   *
   * Before today the yearly total existed on the card but only after a parent
   * moved the billing toggle, so the monthly view was the whole offer as most
   * people read it.
   */
  orYearly: (total: string) => string;
  /**
   * Beside the amount, per currency: tax on top, or tax already inside.
   *
   * BOTH NOW END WITH CANCELLING, 8 December 2026. Her instruction asks for the
   * price to be followed by "plus applicable taxes, cancel anytime.", and that
   * sentence already lived here, one line below the amount, in the per-currency
   * form the three prices need. So her words went into the string that was
   * already saying half of them, rather than beside it: a second line reading
   * "plus applicable taxes" under a line reading "Plus applicable taxes." is
   * the kind of thing nobody notices until a parent does.
   *
   * CAD and USD are both exclusive, so the live site shows her sentence exactly
   * as she wrote it. The inclusive form exists for the euro price, which is off
   * (content/availability.ts); it says the same two things in the order VAT
   * requires, because "VAT included, cancel anytime" would read as one claim
   * about tax.
   */
  taxExclusive: string;
  taxInclusive: string;
  /** Shown for a currency whose amount is not set. */
  priceToBeConfirmed: string;
  /**
   * The two closing lines, shown once under both cards. Everything else that
   * used to sit under them came off on 2 November 2026; the note above
   * `choice` in the English block below says what, and where the disclosures
   * it carried live now.
   */
  choice: string;
  close: string;
};

/**
 * Both languages, rewritten on 29 October 2026 for her readability brief:
 * "Write for a busy parent, at roughly a fourth-grade reading level… short
 * sentences, familiar words, concrete examples and one idea per bullet", and
 * "Apply the same simplicity in natural Canadian French."
 *
 * What that changed, beyond shortening sentences:
 *
 *  - The seven-part "What School & Life gives you" section is gone. It was
 *    around 1,400 words of feature description. In its place came a short
 *    two-column comparison, which her brief of 2 November then removed as
 *    well: the whole panel under the cards is gone, and what is left of it is
 *    `choice` and `close`.
 *  - Each card's list is four bullets of one idea each, down from five and
 *    two supporting lines.
 *
 * What did not change: her own approved lines are still here word for word,
 * marked below, and nothing describes a feature the customer app does not give
 * a customer. scripts/check-app-claims.mjs holds this file to that.
 *
 * THE FRENCH follows the conventions already on /fr rather than new ones:
 * "l'enseignante" as the generic teacher, curly apostrophes, and a
 * non-breaking space before :, ! and ?.
 */
export const appPlans: Record<Locale, AppPlans> = {
  en: {
    /* Her triad of 30 September 2026 splits where the page splits: this is its
       first clause, and the other two head the row underneath. */
    sectionEyebrow: "Start with Clarity",
    sectionHeading: "See what grades don’t show.",

    demoNote: "Opens the demo in a new tab.",
    /* Her brief of 28 October: "Beside the demo links, clearly identify those
       as demo previews unavailable in the customer app at launch." Naming the
       four is the point of the sentence. */
    demoOnly:
      "The demo also shows yearly reports, pages for your child, résumé building and growth since last year. Those are demo previews. They are not in the app at launch.",

    /* Her sentence, 5 December 2026, word for word. */
    englishOnly:
      "Truer Measure is currently English only. A French version is coming.",
    /* Her line, 5 December 2026, word for word, after she confirmed the
       behaviour: the app reads French report cards and answers in English. */
    reportCardLanguage:
      "French report cards are accepted. Explanations are in English for now.",

    /* Her two sentences of 5 December 2026, word for word, with a capital at
       the front of each. Written as the plan speaking, which is what makes
       them comparable: "reads", "adds". */
    compare: {
      free: "Reads and explains report cards.",
      paid:
        "Adds everyday moments, so you see strengths grow over time.",
    },

    demo: {
      button: "See a demo",
      seeHeading: "What you’ll see",
      shots: [
        "A report card, explained in plain words.",
        "Adding a report card. A PDF or a photo works.",
        "A moment kept, and what it shows.",
        "Reflect together: a few questions with your child.",
      ],
      alts: [
        "The app side by side: a report card on the left, and on the right what is going well and where the teacher sees difficulty.",
        "The upload panel: choose a photo, a screenshot or a PDF, or paste the report card text.",
        "A saved moment: what the parent wrote, where it happened, and the strengths it is linked to.",
        "Two questions to answer together, each with a box for the child’s words and a box for what you noticed.",
      ],
      /* Her sentence, 5 December 2026, word for word. */
      fiction: "Examples from our demo. The child and family are fictional.",
      placeholder: "Screenshot coming",
    },

    covers: "One subscription covers one child.",

    free: {
      eyebrow: "School",
      price: "Free",
      /* "for 3 months", 5 December 2026. Her digit, not "three": she wrote
         "Free for 3 months" and a price is read, not recited. The Terms spell
         it out in words, which is where the detail belongs. */
      priceNote: "for 3 months",
      /* Her line, 5 December 2026. She first wrote "starting the day you add
         them" and changed it the same day: "them" for a child is the one
         pronoun her copy rules rule out, on every page, in both languages. */
      priceDetail: "For each child, starting the day you add that child.",
      /* Her two sentences, 5 December 2026, word for word. They match Terms
         section 1: the record stays readable and exportable, and only adding
         stops. */
      priceAfter:
        "After 3 months, you can still read and export everything. To keep adding, switch to School & Life.",
      /* Her instruction of 8 December 2026, the quiet half of the same change
         that put "7 days free" on the other card. */
      noCard: "No card needed.",
      /* Her words, 23 October 2026 (onboarding.choose.school). */
      heading: "Understand your child’s report cards.",
      includes: [
        "Add a report card. A PDF or a photo works.",
        "Read it explained in plain words.",
        "Get questions to ask the teacher.",
        "Get simple ideas to try at home.",
      ],
      only: "Report cards only.",
      /* "Start free" until 9 November 2026. Her instruction: "For school free
         report cards only, what could I write instead of 'Start Free'? Because
         I want most parent to choose school and life."

         The card already shows "Free" as the price, so the button was selling
         the price a second time and the narrow plan read as the generous one.
         The label takes the price off the button, so what a parent compares is
         the scope: School only, or School and Life.

         It was "Choose School only" for an hour that afternoon, until she
         dropped the verb from both buttons: "Instead of CHOOSE SCHOOL ONLY and
         CHOOSE SCHOOL & LIFE. I want: SCHOOL ONLY and SCHOOL AND LIFE." The
         cards render these uppercase, which is why she wrote them that way.
         Note the ampersand went with the verb: the plan is still called School
         & Life in the eyebrow above, and the button spells the word.

         RETIRED 8 December 2026: the free card came off the pricing section
         and this button with it. Her words, kept. */
      ctaRetired: "School only",
    },

    paid: {
      eyebrow: "School & Life",
      /* Her line, moved here from above the cards on 9 November 2026. */
      promise: "See what grades don’t show.",
      /* Her words, 8 December 2026, the day the trial went live in the app. */
      trialLead: "7 days free",
      /* Her line, 8 December 2026, word for word. */
      trialTerms: "Card required, charged on day 7 unless you cancel.",
      heading: "See what everyday moments show.",
      plus: "Everything in School, plus:",
      /* Her four lines, dictated on 1 November and used word for word. They
          say what a parent gets rather than what the app holds, which is why
          they are shorter than what they replaced.
          The profile, the timeline and Reflect together moved into the
          expanded comparison on 1 November, which her brief of 2 November
          then removed. So the website no longer names them anywhere, and
          these four lines are the whole of what the paid plan says it does.
          Her brief is explicit that nothing replaces what came off. */
      includes: [
        "Recognize what grades miss.",
        "Keep the moments that show it.",
        "Make five minutes together a habit.",
        "See the bigger picture.",
        /* Her instruction, 8 December 2026: "Add one line to School & Life's
           features: a page to bring to the teacher, in English or French."
           Written verb-first like the four above it, which is the list's shape.

           CHECKED IN THE APP before it went on the page, not taken from the
           brief: js/ai.js writes it for School & Life only, js/account.js keeps
           it out of the demo entirely (ACCOUNT_ONLY), and the language row is
           open because her French labels were approved on 7 December
           (teacherPage.frApproved). So "in English or French" is a fact about
           today, and this is the one thing on the site that comes back in
           French while the app's own interface does not. */
        "Get a page to bring to the teacher, in English or French.",
      ],
      tagline: "Get the Truer Measure.",
      /* "School and Life" from 9 November until 8 December 2026, when the trial
         went live and her instruction replaced it: "Every main sign-up button
         goes to app.truermeasure.com and says 'Start your free week'."

         The card still names the plan twice above this, in the eyebrow and in
         the comparison, so the button is free to say what pressing it does.
         Rendered uppercase, like every button here. The free card's label is
         deliberately NOT this: that button starts three free months with no
         card, so "your free week" would be the wrong week. */
      cta: "Start your free week",
      billing: "Pay monthly or yearly.",
      /* Her cancel sentence, 20 October 2026, in her words. The app shows this
         one; the website shows cancelLine below. */
      cancel:
        "Cancel any time. School & Life stays until the end of the paid period, and everything you added stays with you.",
      /* Her line of 5 December 2026, word for word, with a capital at the
         front. Left as one sentence on purpose: it is hers, and three short
         ones under a button read as three separate warnings.

         "in the app under Settings" became "in Settings" on 18 December 2026,
         her instruction, the only change to the sentence. It is also how the
         Terms name the place, in section 4. The French line below still says
         "dans l’application, sous Settings" and is left alone: her
         instruction was for this card's English copy, and the reason that line
         spells the place out is its own, recorded above it. */
      cancelLine:
        "You can cancel any time in Settings, or by emailing support@truermeasure.com, and access lasts to the end of the period you paid for.",
      /* Her sentence, 5 December 2026, word for word. */
      renews: "Renews automatically unless you cancel.",
    },

    perMonth: "/ month",
    perYear: "/ year",
    intervalLabel: "Pay",
    monthlyWord: "Monthly",
    yearlyWord: "Yearly",
    yearlyNote: (monthly, saved) =>
      `${monthly} a month, paid once a year. You save ${saved}.`,
    orYearly: (total) => `Or ${total} a year.`,
    /* Her sentence of 8 December 2026, word for word, with a capital at the
       front because it follows the yearly total. */
    taxExclusive: "Plus applicable taxes, cancel anytime.",
    taxInclusive: "VAT included. Cancel anytime.",
    priceToBeConfirmed: "Price to be confirmed",

    /**
     * THE CLOSING LINES, and what used to be under them.
     *
     * Her brief of 2 November 2026 took the whole "Compare the two plans"
     * panel off both languages: the control that opened it, the two-column
     * comparison, the repeated subscription and cancellation lines, the
     * monthly reading allowance and the fictional example. These two lines
     * were inside it. They now stand on their own under the cards, with no box
     * around them and nothing written to replace what came off, which that
     * brief rules out: "Do not add replacement explanations."
     *
     * WHERE THE DISCLOSURES ARE NOW, so nobody puts them back here by
     * accident. Her brief: "Subscription conditions and reading limits remain
     * unchanged; preserve their existing disclosures elsewhere in the purchase
     * journey and legal documents." On the website, what a subscription covers
     * is still on the paid card (`covers`), and `demoNote` and `demoOnly` are
     * untouched.
     *
     * The two that left the website are not in the same position, and the note
     * here said they were until the app session corrected it on 3 November
     * 2026, which was checked in the app rather than taken on trust:
     *
     *  - THE CANCELLATION SENTENCE is read before paying. It is her own words
     *    in the app's js/config.js (plan.terms.cancel), on the purchase
     *    confirmation sheet beside the child's name and the price, and again
     *    on Stripe's own page. `paid.cancel` is kept in this file because
     *    whoever connects these buttons will need her sentence.
     *
     *  - THE READING ALLOWANCE is read nowhere before paying. No figure
     *    appears on the confirmation sheet, anywhere else in the app, or on
     *    this website; the ceiling is enforced in server/engine.js from
     *    TM_AI_CAP_FULL_USD and TM_AI_CAP_SCHOOL_USD, and the only thing a
     *    parent ever sees is the message when it is already reached: "This
     *    month's readings are complete. New additions are kept and will be
     *    read next month."
     *
     *    The legal half is a draft, not nothing, which the app session
     *    corrected a second time on 3 November and which was read here before
     *    being written down. Draft Terms 1.3 §1 carries a paragraph headed
     *    "Monthly limit on new readings", describing the pause in plain words
     *    with no figure and tagged counsel question 3f. But 1.3 is unapproved
     *    and unpublished: the Terms that are live, and that this site links
     *    to, are 1.2 of 3 October, and 1.2 says nothing about a limit at all.
     *
     * So her instruction to preserve that disclosure elsewhere is met by a
     * document nobody can read yet, and by nothing a parent meets before
     * paying. It is recorded for her in docs/launch-readiness-2026-11-02.md
     * rather than solved here, because writing a limit onto this page is what
     * her brief of 2 November ruled out, and inventing a retention or usage
     * policy is a standing no.
     *
     * Both lines are hers. The first is unchanged from 29 October. The second
     * is her own closing line with a new ending, dictated on 2 November:
     * "see the bigger picture" in place of "understand the picture they
     * build".
     */
    choice: "You choose what goes in. Nothing is added without you.",
    close:
      "You capture the moments. Truer Measure helps you see the bigger picture.",
  },

  fr: {
    sectionEyebrow: "Commencez par la clarté",
    sectionHeading: "Voyez ce que les notes ne montrent pas.",

    demoNote: "Ouvre la démo dans un nouvel onglet.",
    demoOnly:
      "La démo montre aussi les bilans annuels, les pages pour votre enfant, la création d’un CV et la croissance depuis l’an dernier. Ce sont des aperçus. Ils ne font pas partie de l’application au lancement.",

    /* Her sentence, 5 December 2026, word for word, with the file's curly
       apostrophes. This is the one line on /fr that tells a parent reading
       French that the app itself is not. */
    englishOnly:
      "Truer Measure est pour l’instant offert en anglais seulement. Une version française s’en vient.",
    /* Her line, 5 December 2026, word for word, with the file's curly
       apostrophe. On /fr this is the sentence that answers the question the
       French bullets raise and do not settle. */
    reportCardLanguage:
      "Les bulletins en français sont acceptés. L’explication est en anglais pour l’instant.",

    /* Her two sentences in natural French, 5 December 2026. "au fil du temps"
       rather than "avec le temps", because the French product page already
       uses it ("Au fil du temps, vous batissez un portrait de votre
       enfant"), and the same phrase should not arrive in two shapes. The
       plan is the subject in both, as in the English. */
    compare: {
      free: "Lit et explique les bulletins.",
      paid:
        "Ajoute les moments du quotidien, pour voir les forces grandir au fil du temps.",
    },

    demo: {
      button: "Voir la démo",
      seeHeading: "Ce que vous verrez",
      shots: [
        "Un bulletin, expliqué en mots simples.",
        "L’ajout d’un bulletin, en PDF ou en photo.",
        "Un moment gardé, et ce qu’il révèle.",
        "Réfléchissez ensemble : quelques questions avec votre enfant.",
      ],
      alts: [
        "L’application côte à côte : un bulletin à gauche, et à droite ce qui va bien et les difficultés notées par l’enseignante.",
        "Le panneau d’ajout : choisissez une photo, une saisie d’écran ou un PDF, ou collez le texte du bulletin.",
        "Un moment gardé : ce que le parent a écrit, où cela s’est passé, et les forces qui s’y rattachent.",
        "Deux questions à explorer ensemble, chacune avec une case pour les mots de l’enfant et une case pour ce que vous avez remarqué.",
      ],
      /* Her sentence, word for word, with the file's curly apostrophe. */
      fiction:
        "Exemples tirés de notre démo. L’enfant et la famille sont fictifs.",
      placeholder: "Capture d’écran à venir",
    },

    covers: "Un abonnement couvre un enfant.",

    free: {
      eyebrow: "École",
      price: "Gratuit",
      /* "pendant 3 mois", 5 December 2026, with the English. "Gratuit 3 mois"
         would fit the slot better and is how a price tag would say it, but it
         drops the preposition French needs to stay a sentence fragment rather
         than a label. */
      priceNote: "pendant 3 mois",
      /* Her French, 5 December 2026, with the file's curly apostrophe. */
      priceDetail: "Pour chaque enfant, à partir du jour où vous l’ajoutez.",
      /* Her French, 5 December 2026, word for word, with the file's curly
         apostrophe and the plan named as /fr names it: "École et vie". She
         typed "École et Vie" and asked for the spelling the French pages
         already use, which is this one. */
      priceAfter:
        "Après 3 mois, vous pouvez toujours consulter et exporter tout ce qui a été ajouté. Pour continuer à en ajouter, passez à École et vie.",
      /* Her instruction of 8 December 2026, in French. "Aucune carte requise"
         rather than "sans carte": the English is a sentence and so is this. */
      noCard: "Aucune carte requise.",
      heading: "Comprenez les bulletins de votre enfant.",
      includes: [
        "Ajoutez un bulletin, en PDF ou en photo.",
        "Recevez une explication en mots simples.",
        "Recevez des questions à poser à l’enseignante.",
        "Recevez des idées simples à essayer à la maison.",
      ],
      only: "Bulletins seulement.",
      /* "Commencer gratuitement" until 9 November 2026, with the English. The
         same reasoning: le prix est déjà affiché sur la carte. Both buttons
         lost their verb when she set the English pair, so these are the plan
         names and nothing else.

         Retired 8 December 2026 with the English. */
      ctaRetired: "École seulement",
    },

    paid: {
      eyebrow: "École et vie",
      /* Déplacé au-dessus du prix le 9 novembre 2026, avec l'anglais. This is
         the sentence that was the section heading, word for word. */
      promise: "Voyez ce que les notes ne montrent pas.",
      /* "7 days free" in French, 8 December 2026. */
      trialLead: "7 jours gratuits",
      /* Her French, 8 December 2026, word for word. */
      trialTerms: "Carte requise, facturée au jour 7 sauf annulation.",
      heading: "Voyez ce que les moments du quotidien montrent.",
      plus: "Tout ce qu’il y a dans École, plus :",
      includes: [
        "Remarquez ce que les notes ne montrent pas.",
        "Gardez les moments qui le révèlent.",
        "Faites de cinq minutes ensemble une habitude.",
        "Voyez le portrait d’ensemble.",
        /* "l'enseignante" as the generic teacher, the convention this file and
           the French card already use. */
        "Obtenez une page à apporter à l’enseignante, en anglais ou en français.",
      ],
      tagline: "Obtenez une juste mesure.",
      /* Her French, 8 December 2026, given exactly: "Commencer la semaine
         gratuite". An infinitive rather than the -ez imperative the rest of
         this file uses, because it is hers and it is a button. */
      cta: "Commencer la semaine gratuite",
      billing: "Payez au mois ou à l’année.",
      cancel:
        "Annulez quand vous voulez. École et vie reste jusqu’à la fin de la période payée, et tout ce que vous avez ajouté reste avec vous.",
      /* SETTINGS STAYS IN ENGLISH, and that is deliberate. The app's interface
         is English only, so "sous Réglages" would send a French parent looking
         for a label that is not on the screen. The word is the thing to tap,
         so it is quoted as it appears there, the way a French manual names an
         English button. Translate it the day the app has a French interface,
         and not before. */
      cancelLine:
        "Vous pouvez annuler à tout moment dans l’application, sous Settings, ou en écrivant à support@truermeasure.com, et l’accès se poursuit jusqu’à la fin de la période payée.",
      /* Her sentence, word for word. */
      renews: "Se renouvelle automatiquement, sauf si vous annulez.",
    },

    perMonth: "/ mois",
    perYear: "/ an",
    intervalLabel: "Payer",
    monthlyWord: "Par mois",
    yearlyWord: "Par année",
    yearlyNote: (monthly, saved) =>
      `${monthly} par mois, payé une fois par année. Vous économisez ${saved}.`,
    orYearly: (total) => `Ou ${total} par année.`,
    /* Her sentence of 8 December 2026 in French. "Annulez quand vous voulez" is
       the file's own phrasing for it, from `paid.cancel`, so the same promise
       does not arrive in two shapes. */
    taxExclusive: "Plus les taxes applicables, annulez quand vous voulez.",
    taxInclusive: "TVA incluse. Annulez quand vous voulez.",
    priceToBeConfirmed: "Prix à confirmer",

    /* Her two lines of 2 November, word for word, with one styling decision:
       she typed the French mark as "Juste mesure", and her brief asks to
       "preserve the approved French brand styling", so it is capitalised the
       way /fr carries it (content/i18n.ts, and FRENCH_MARK at the foot of this
       file). Nothing else about the sentence changed. */
    choice: "Vous choisissez ce que vous ajoutez. Rien n’est ajouté sans vous.",
    close:
      "Vous gardez les moments. Juste Mesure vous aide à voir le portrait d’ensemble.",
  },
};

/** Convenience for a page that already knows its locale. */
export function appPlansFor(locale: Locale): AppPlans {
  return appPlans[locale];
}

/**
 * The French mark, in one place.
 *
 * Her brief says "preserve Juste Valeur(TM)". Nothing on this site has ever
 * carried that name; what it does carry, since her ruling of 1 October, is
 * "Une Juste Mesure" (content/i18n.ts) and the headline "une juste mesure" on
 * the French home page. justemesure.ca is her domain; justevaleur.ca, as she
 * established on 2 October, is someone else's, and "valeur" is the accounting
 * term for fair value. So the mark kept here is the one that exists. If she
 * means the other, this line is the only edit.
 */
export const FRENCH_MARK = "Juste Mesure\u2122";
