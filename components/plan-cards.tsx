"use client";

import { useEffect, useState } from "react";
import {
  CURRENCY_CODES,
  SegmentedToggle,
  type CurrencyCode,
} from "@/components/currency-toggle";
import {
  CARRIES_CHOICE,
  DEFAULT_CURRENCY,
  DEFAULT_INTERVAL,
  GOES_TO_DEMO,
  SHOW_PRICES,
  appPlansFor,
  money,
  monthlyEquivalent,
  planHref,
  yearlyAmount,
  yearlySaving,
  type BillingInterval,
} from "@/content/app-plans";
import type { AppPrice } from "@/content/app-prices";
import { JOIN_HREF, notYetAvailable } from "@/content/availability";
import type { Locale } from "@/content/i18n";

/**
 * The app offer: School and School & Life, as two cards a parent can act on.
 *
 * ── HER BRIEF OF 29 OCTOBER 2026, AND WHAT IT CHANGED ─────────────────────
 *
 * 1. "Choose the currency automatically. Remove the currency toggle. Parents
 *    must not see buttons, a dropdown or any other control for switching
 *    between CAD, USD and EUR." So the currency selector is gone. The currency
 *    is still decided before the page paints, from the visitor's country, and
 *    CSS shows one of the three amounts that are all in the HTML
 *    (app/globals.css, app/layout.tsx). The monthly/yearly choice stays: it is
 *    a billing decision a parent is allowed to make, not a currency.
 *
 * 2. "Put the price and payment choices at the top of School & Life", grouped:
 *    the plan name, the price, the billing choice, what a subscription covers,
 *    and the button. That group is the first thing in each card now, and the
 *    free card mirrors it, so the two cards scan the same way: name, price,
 *    scope, action. The explanation follows underneath instead of pushing the
 *    button down the page.
 *
 * 3. "ONE SUBSCRIPTION COVERS ONE CHILD", which replaces the per-account
 *    wording. It sits in that top group, beside the price.
 *
 * All copy, both languages, is in content/app-plans.ts with its sources named
 * there. This file is layout.
 *
 * ── HER BRIEF OF 2 NOVEMBER 2026 ──────────────────────────────────────────
 *
 * The expandable "Compare the two plans" panel that used to sit under the
 * cards is gone: the summary that opened it, the two-column comparison, the
 * repeated subscription and cancellation lines, the reading-allowance box and
 * the fictional example. Two of its lines survive, as a shared block under
 * both cards with no box and no second expandable section. Nothing was written
 * to replace the rest, which the brief rules out, and the disclosures it
 * carried are the app's and checkout's: see the note above `choice` in
 * content/app-plans.ts.
 *
 * ── WHY THIS IS STILL A CLIENT COMPONENT ──────────────────────────────────
 *
 * Two reasons left: the billing-period choice is state, and the links have to
 * carry the detected currency to the app. The amounts arrive as a prop, never
 * as an import, so no unapproved price reaches a published JavaScript chunk
 * (content/app-prices.ts explains the measurement behind that).
 */

export function PlanCards({
  locale = "en",
  prices = [],
  showEyebrow = true,
}: {
  locale?: Locale;
  prices?: AppPrice[];
  /**
   * Whether to print "Start with Clarity" above the cards.
   *
   * It was `showHeading` until 9 November 2026, when the headline under that
   * eyebrow moved onto the paid card and only the eyebrow was left in the
   * band. Renamed rather than kept, because a prop that says "heading" and
   * governs an eyebrow is the kind of small lie that costs an hour later.
   *
   * The two product pages pass false. The label belongs to the home page,
   * where it names the first of three parts; on a page that is entirely about
   * this one offer it would be labelling the whole page.
   */
  showEyebrow?: boolean;
}) {
  const t = appPlansFor(locale);
  const [currency, setCurrency] = useState<CurrencyCode>(DEFAULT_CURRENCY);
  const [interval, setInterval] = useState<BillingInterval>(DEFAULT_INTERVAL);
  const yearly = interval === "year";

  /* Which currency is showing was decided before the browser had the page, by
     Netlify's edge function (netlify/edge-functions/currency.ts), and CSS is
     what shows it. This only catches React's state up, so the links hand the
     app the currency the parent is actually looking at.

     It reads the attribute and nothing else. It used to fall back to guessing
     from the browser's languages, which is exactly what her correction of
     29 October ruled out: no attribute now means USD, her rule of 4 November
     for a country that cannot be determined. */
  useEffect(() => {
    const root = document.documentElement;
    /* The attribute, or what the inline script in app/layout.tsx saved before
       React touched the page. The second is the one that matters if hydration
       ever fails: React then re-renders from scratch and drops an attribute it
       never rendered, which would turn a euro price into a Canadian one
       without anybody noticing. Seen while testing, and cheap to defend. */
    const known =
      root.getAttribute("data-tm-currency") ||
      (window as { __TM_CURRENCY?: string | null }).__TM_CURRENCY ||
      null;
    if (known && (CURRENCY_CODES as readonly string[]).includes(known)) {
      if (root.getAttribute("data-tm-currency") !== known) {
        root.setAttribute("data-tm-currency", known);
      }
      setCurrency(known as CurrencyCode);
    }
  }, []);

  /* The billing period is React's alone, unlike the currency, so it is mirrored
     onto the same element for the click-time stamp in app/layout.tsx to read.
     Both parameters then come from one place in the DOM. */
  useEffect(() => {
    document.documentElement.setAttribute("data-tm-interval", interval);
  }, [interval]);

  /* What the plan links hand to the app: the currency the parent is looking at
     and the period selected with it. */
  const carry = { currency, interval };
  const handoff = CARRIES_CHOICE ? { "data-tm-handoff": "1" } : {};
  const showPrices = SHOW_PRICES && prices.length > 0;

  return (
    <>
      {/* ---------- The section label ---------- */}
      {/* "Start with Clarity", and nothing else.
          The headline that sat under it, "See what grades don't show.", moved
          onto the paid card on 9 November 2026: her instruction was that it
          "needs to be on the … of the paid tier (School and Life) only", and
          she is right about why. The free plan reads report cards and says so
          ("Report cards only."), so a promise to show what grades do NOT show
          was being made over a card that cannot keep it, and a claim centred
          above two cards is read as covering both.

          THE EYEBROW STAYS, her correction the same evening: "Start with
          clarity needed to stay where it was." I had taken it off with the
          headline, on the reasoning that a lone eyebrow looks like something
          failed to render. That was wrong here, because this label is not
          decoration: it is the first of the three that name the parts of the
          home page, with "Continue with Community." and "Grow with
          Proximity." below it. Take it away and the sequence loses its first
          step. */}
      {showEyebrow && (
        <div className="mx-auto mb-8 max-w-[560px] text-center text-[11.5px] font-semibold uppercase tracking-[0.26em] text-rose">
          {t.sectionEyebrow}
        </div>
      )}

      {/* ---------- The two cards ---------- */}
      {/* Equal heights, her instruction of 1 November. They were each their
          own height from 29 October, to avoid the empty area that stretching
          the shorter card creates; with the box above the cards gone, she
          wants them level again.

          ── FOUR PIECES, NOT TWO CARDS (her brief, 2 November 2026) ────────
          "Show whether the paid price, billing choice and paid registration
          button are visible without scrolling on a typical phone viewport.
          Having them below the entire free card does not satisfy my request…
          adjust the layout so the plan choices, pricing and actions come
          before the longer benefit lists."

          THE PAID CARD IS TWO ELEMENTS: the choice (name, price, billing
          period, what it covers, the button and the demo note) and the
          benefits. The free card is still one. In the markup they run paid
          choice, free card, paid benefits, so on a phone, in one column, both
          choices come before the longer list that explains the paid plan.

          AND THE PAID CHOICE LEADS ON A PHONE, which is what actually meets
          her condition. Measured at 390px on 2 November: with the free choice
          first, the paid button's bottom edge sat at 829px in English and
          870px in French, so it cleared an 844px viewport in one language only
          and neither with a browser's own chrome over it. Leading with it puts
          the price, the billing choice and the button inside the first screen
          of a 667px phone in both languages, without shortening a single line.
          It is the markup order, not a CSS `order`, so what a screen reader
          reads is what the eye sees.

          On a desktop nothing moves. The free card spans both rows in column
          one; the paid card's two pieces take column two, with zero row gap
          and no border or rounding on the edges where they meet, so the column
          reads as the single card she approved. The paid card's shadow is on
          both pieces: the lower one paints after the upper one and covers the
          seam. Because the paid list is no longer inside its card on a phone,
          it repeats the plan's name above it, hidden from md up where the card
          already says it.

          From md up, each piece is placed in its own cell — the choices on
          row 1 and the benefits on row 2, each column keeping its own card —
          so the desktop presentation she has already seen does not change.
          The row gap is zero and the inner edges lose their border and their
          rounding, so a column reads as one card; the grid's own rows are
          what keep the two cards level, which the flex-1 spacer used to do.
          The paid card's shadow is on both of its pieces: the lower one
          paints after the upper one and covers the seam. */}
      {/* ---------- One card ---------- */}
      {/* ONE OFFER, 8 December 2026. Her instruction: "Remove the School card
          … Show School & Life alone as the single offer … Lay it out so one
          card looks intentional, not like something is missing."

          WHAT MAKES IT LOOK INTENTIONAL rather than widowed, in order of how
          much it does:

            - A narrow card, max-w-[460px], centred. The two-card grid was
              860px wide; one card left in a 860px box reads as a gap with a
              card in it, and a card that spans the full width reads as a
              banner. 460px is about the width each card had, so the thing a
              parent saw yesterday is the thing they see today, in the middle.
            - Everything in one box. The paid card used to be two pieces, split
              so the price could lead on a phone while the free card sat
              between them in the markup. With nothing between them the split
              has no job, so the rule that separated the pieces is now a rule
              inside one card, and the md-only seam handling is gone with it.
            - One list, not two. The free card's four bullets moved in above
              the paid five, and "Everything in School, plus:" came off. A
              single offer that did not mention report cards would be a worse
              hole than the one the free card left.

          The card keeps its own colours, shadow and sizes. Nothing about the
          offer itself changed: same price, same handoff parameters, same
          button. */}
      <div className="mx-auto max-w-[460px]">
        <div
          className="flex flex-col rounded-[2px] border border-transparent bg-bark px-6 pb-7 pt-7 text-center md:px-8"
          style={{ boxShadow: "0 12px 48px rgba(43,34,32,.18)" }}
        >
          <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-rose-dark">
            {t.paid.eyebrow}
          </div>

          {/* The promise, above the price. Her placement, 9 November 2026: it
              is the reason to read the amount, so it comes before the amount.
              Set below the price's 36px so the two do not compete, and in the
              heading face so it reads as a sentence rather than a label. */}
          <h3
            className="font-heading mt-3 text-balance font-medium text-parchment"
            style={{ fontSize: "clamp(20px,2.6vw,24px)", lineHeight: 1.15 }}
          >
            {t.paid.promise}
          </h3>

          {/* The price, the period, the scope and the button: one group, in
              that order, which is her brief of 29 October. */}
          <div className="mt-4">
            {showPrices ? (
              /* All three currencies are in the HTML and CSS shows exactly one,
                 chosen by the attribute the inline script in app/layout.tsx
                 sets before the page paints. Measured on 29 October: picking
                 after mount instead showed a visitor in France, Germany or the
                 United States CA$47 for about 650ms before it corrected, and a
                 false price is worse than a slow one. */
              prices.map((p) => {
                /* Pulled out of `p` so TypeScript carries the narrowing into
                   the note below, where the yearly figures need a number and
                   not `number | null`. Reading it off `p.amount` again inside
                   the JSX loses it: nothing tells the compiler that a rendered
                   `amount` means the amount was set. */
                const set = p.amount;
                const amount =
                  set === null
                    ? null
                    : money(p.symbol, yearly ? yearlyAmount(set) : set);
                const tax =
                  p.tax === "inclusive" ? t.taxInclusive : t.taxExclusive;
                return (
                  <div key={p.code} data-tm-price={p.code}>
                    {amount !== null && set !== null ? (
                      <>
                        {/* "7 DAYS FREE", her instruction of 8 December 2026,
                            the day the trial went live in the app. Above the
                            amount because that is the order she wrote and the
                            order a parent decides in: free first, then what it
                            becomes.

                            Inside the per-currency block on purpose. Only one
                            of these blocks is ever on screen (the inline script
                            in app/layout.tsx sets the attribute before paint),
                            so this renders once, and it cannot appear over a
                            card whose amount turned out not to be set. */}
                        <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-rose-dark">
                          {t.paid.trialLead}
                        </div>
                        {/* WHAT THE FREE WEEK ASKS FOR, her line of 8 December
                            2026, directly under the lead where she put it. The
                            card said free, and said cancel anytime, and never
                            said a card is taken or when it is charged; the
                            free card's "No card needed." carried that by
                            implication, which is not a disclosure.

                            At the note size used elsewhere on this card, not
                            the lead's, so it reads as the condition on the
                            offer rather than as part of the offer. */}
                        <p
                          className="mt-[6px] text-parchment/70"
                          style={{ fontSize: 11, lineHeight: 1.45 }}
                        >
                          {t.paid.trialTerms}
                        </p>
                        <div
                          className="font-heading mt-[6px] text-parchment"
                          style={{ fontSize: 36, lineHeight: 1.05 }}
                        >
                          {amount}
                          <span className="ml-2 font-sans text-[13px] text-muted">
                            {yearly ? t.perYear : t.perMonth}
                          </span>
                        </div>
                        <div
                          className="mt-[7px] font-sans text-muted"
                          style={{ fontSize: 11, lineHeight: 1.45 }}
                        >
                          {/* Yearly view: what it works out to monthly and
                              what it saves. Monthly view: the yearly total, so
                              the whole offer is on the card without touching
                              the toggle, which is her instruction of 5
                              December 2026. Both come from `p.amount` through
                              the same two helpers, so there is still one price
                              per currency in this codebase. */}
                          {yearly
                            ? t.yearlyNote(
                                money(p.symbol, monthlyEquivalent(set)),
                                money(p.symbol, yearlySaving(set)),
                              ) +
                              " " +
                              tax
                            : t.orYearly(money(p.symbol, yearlyAmount(set))) +
                              " " +
                              tax}
                        </div>
                      </>
                    ) : (
                      <div className="inline-block rounded-[2px] border border-dashed border-rose-dark px-3 py-[6px] text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-dark">
                        {t.priceToBeConfirmed}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              /* No approved price to show, so the card states the shape of the
                 billing instead of leaving a hole where a price belongs. */
              <div
                className="font-heading text-parchment"
                style={{ fontSize: 20, lineHeight: 1.2 }}
              >
                {t.paid.billing}
              </div>
            )}
          </div>

          {showPrices && (
            <div className="mt-4 flex justify-center">
              <SegmentedToggle<BillingInterval>
                value={interval}
                onChange={setInterval}
                options={[
                  { value: "month", text: t.monthlyWord },
                  { value: "year", text: t.yearlyWord },
                ]}
                tone="dark"
                groupLabel={t.intervalLabel}
              />
            </div>
          )}

          {/* THAT IT RENEWS BY ITSELF, her sentence of 5 December 2026, with
              the price rather than with the cancel line under the button. A
              parent decides at the amount, and "47 a month" and "it keeps
              charging" are one fact rather than two; the cancel line then
              answers the next question, which is how to stop.

              Above `covers` because it is about the money and `covers` is
              about the child, and the group reads price, terms, scope.

              The live Terms, section 2, say the same thing at length: the
              subscription renews automatically at the start of each billing
              period and the card is charged again unless it is cancelled
              first. */}
          <p
            className="mt-4 text-parchment/70"
            style={{ fontSize: 12.5, lineHeight: 1.5 }}
          >
            {t.paid.renews}
          </p>
          <p
            className="mt-[6px] text-parchment/70"
            style={{ fontSize: 12.5, lineHeight: 1.5 }}
          >
            {t.covers}
          </p>

          <a
            href={planHref("full", carry)}
            {...handoff}
            {...(GOES_TO_DEMO ? { target: "_blank", rel: "noopener" } : {})}
            /* Transparent border to match the free card's outlined button, so
               the two buttons have identical boxes. */
            className="mt-3 block w-full rounded-[2px] border border-transparent bg-parchment px-5 py-[13px] text-[12px] font-bold uppercase tracking-[0.13em] text-bark no-underline"
          >
            {t.paid.cta}
          </a>
          {GOES_TO_DEMO && (
            <p
              className="mt-[8px] text-parchment/60"
              style={{ fontSize: 11, lineHeight: 1.45 }}
            >
              {t.demoNote}
            </p>
          )}
          {/* HOW TO CANCEL, under the button that starts the subscription. Her
              instruction of 5 December 2026 put it here: "the pricing section
              and the main buttons' surrounding text".

              AFTER the button, not before it, so it does not move. She
              measured this card at 390px on 2 November to get the price, the
              billing choice and the button inside the first screen of a 667px
              phone in both languages, and text added above the button would
              undo that work.

              Not behind SHOW_PRICES: it is a term, not an amount, and it is
              true whether or not the build carries approved prices. */}
          <p
            className="mt-[10px] text-parchment/60"
            style={{ fontSize: 11, lineHeight: 1.5 }}
          >
            {t.paid.cancelLine}
          </p>

          {/* ---------- What the subscription does ---------- */}
          {/* ONE LIST, 8 December 2026: the free card's four bullets followed
              by the paid five. Her own words throughout, in their own order;
              nothing was rewritten to join them.

              The four that came across are what the product does with a report
              card: add one, read it explained in plain words, get questions for
              the teacher, get ideas for home. School & Life is all of that plus
              the rest, which the Terms say in section 1 and which the heading
              "Everything in School, plus:" used to say here. With the free card
              gone that heading pointed at nothing, so the bullets it pointed at
              came inside instead. A single offer that never mentioned report
              cards would have left a worse hole than the free card did.

              Above the card's own rule, where the paid list sat on a phone.
              `compact` because nine bullets at the roomier spacing cost about
              30px for nothing. */}
          <div className="mt-6 border-t border-charcoal pt-5 text-left">
            <Bullets
              items={[...t.free.includes, ...t.paid.includes]}
              tone="dark"
              compact
            />
            <p
              className="text-parchment/70"
              style={{ fontSize: 12.5, lineHeight: 1.5 }}
            >
              {t.paid.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* NO "SEE A DEMO" BUTTON, AND NO COMPARISON, 8 December 2026.

          The demo link that stood here from 5 December is gone, with every
          other invitation to demo.truermeasure.com on the site. Her
          instruction: "No public demo… Don't change or take down
          demo.truermeasure.com itself: Jolene shares it directly when she
          chooses." So the demo keeps running and the site stops pointing at
          it. `demo.button` and `demoOnly` are kept, retired, in
          content/app-plans.ts.

          The two-column comparison came off with the free card: it set one
          plan's sentence against the other's, and there is one plan here now.
          Her two sentences are kept there too. */}

      {/* THE APP'S LANGUAGE, her sentence of 5 December 2026, in the slot
          between the cards and her closing block where the demo note sits in a
          non-launch build. Near the plans, which is where she asked for it, and
          after the buttons so nothing above them moves.

          It is the only line on this site that says which language the app is
          in. On /fr it is the one sentence telling a parent who has read the
          whole page in French that the product is not.

          It says nothing about report cards, on her instruction: whether a
          French bulletin is read, and what language a reading comes back in,
          are separate questions she is confirming before either goes on the
          page. Do not add them to this sentence. */}
      <p
        className="mx-auto mt-5 max-w-[680px] text-center text-smoke"
        style={{ fontSize: 12.5, lineHeight: 1.55 }}
      >
        {t.englishOnly}
      </p>
      {/* WHAT HAPPENS TO A FRENCH REPORT CARD, her line of 5 December 2026,
          directly under the sentence above and tight against it so the two
          read as one note about language rather than two unrelated remarks.

          She confirmed the behaviour before this went on the page: the app
          reads French report cards, and the explanation comes back in English
          for now. Both halves are here because accepting the document and
          answering in the parent's language are different promises and only
          the first is kept today.

          The four French bullets stay as they are, her instruction. So on /fr
          this is the only line that says which language an explanation
          arrives in. */}
      <p
        className="mx-auto mt-[6px] max-w-[680px] text-center text-smoke"
        style={{ fontSize: 12.5, lineHeight: 1.55 }}
      >
        {t.reportCardLanguage}
      </p>
      {/* WHERE IT IS NOT OPEN YET, her sentence of 5 December 2026, in the same
          cluster as the two language lines because it answers the same kind of
          question: what a parent needs to know before pressing a button.

          The app refuses sign-ups from Québec and from European Union
          countries after its "where you live" step. Until today this site said
          nothing about that and quoted a euro price, so a parent in Lyon or
          Rimouski could read the whole page, choose a plan and be stopped at
          the door. The euro price and the EU withdrawal link came off with
          this line; content/availability.ts holds all three.

          "Join the list" is a mailto, her instruction: "Don't use or build a
          waitlist form." Nothing is collected here and no record is created.
          The full stop is outside the link, so the underline covers her three
          words and not the punctuation. */}
      <p
        className="mx-auto mt-[6px] max-w-[680px] text-center text-smoke"
        style={{ fontSize: 12.5, lineHeight: 1.55 }}
      >
        {notYetAvailable[locale].lead}{" "}
        <a
          href={JOIN_HREF}
          className="text-rose underline underline-offset-2 hover:text-bark"
        >
          {notYetAvailable[locale].join}
        </a>
        .
      </p>

      {/* ---------- Her two closing lines ---------- */}
      {/* Her brief of 2 November: these two lines, "displayed once as a shared
          block directly beneath the School and School & Life cards… clean
          spacing and readable text, without a surrounding box or another
          expandable section." So: no border, no background, no <details>, and
          one block for both cards rather than one under each. They keep the
          sizes they had inside the panel that came off, which is the only part
          of it that survives. */}
      <div className="mx-auto mt-10 max-w-[680px] text-center">
        <p
          className="text-balance text-dusk"
          style={{ fontSize: 14.5, lineHeight: 1.65 }}
        >
          {t.choice}
        </p>
        {/* Balanced wrapping, so neither language ends on a one-word line. */}
        <p
          className="font-heading mt-4 text-balance text-bark"
          style={{ fontSize: "clamp(17px,2.1vw,21px)", lineHeight: 1.35 }}
        >
          {t.close}
        </p>
      </div>
    </>
  );
}

function Bullets({
  items,
  tone,
  compact = false,
}: {
  items: readonly string[];
  tone: "dark" | "light";
  compact?: boolean;
}) {
  return (
    <ul
      className={`mb-4 mt-3 flex list-none flex-col text-left ${
        compact ? "gap-[6px]" : "gap-[8px]"
      } ${tone === "dark" ? "text-parchment/85" : "text-smoke"}`}
      style={{ fontSize: 14, lineHeight: 1.5 }}
    >
      {items.map((item) => (
        <li key={item} className="relative pl-[17px]">
          <span
            aria-hidden="true"
            className={`absolute left-0 top-[8px] h-[5px] w-[5px] rounded-full ${
              tone === "dark" ? "bg-rose-dark" : "bg-rose"
            }`}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
