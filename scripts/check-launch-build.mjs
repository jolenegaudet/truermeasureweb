/**
 * Does `out/` hold the launch build she approved, or something else?
 *
 * Written 2 November 2026, for her brief of that day: "Identify any
 * preview-only flags or settings that would hide prices or prevent
 * registration in the ordinary deployed build. Prepare and verify the intended
 * launch configuration locally."
 *
 * The flags are environment variables, so the only honest way to know what a
 * build is is to read what came out of it. This reads the exported HTML and
 * says which of three things `out/` is:
 *
 *   maintenance   no amounts anywhere: what Netlify builds today, and what a
 *                 maintenance redeploy of the current live site must stay
 *   review        amounts, buttons still on the demo with both demo labels:
 *                 the release candidate she is reviewing
 *   launch        amounts, buttons on the customer app, demo labels gone:
 *                 only possible once the app host exists
 *
 * Then it checks everything that must be true of whichever one it found, and
 * exits 1 on the first thing that is not. It is a check, not a build step:
 * `npm run build` does not run it, because the prebuild checks
 * (check-legal-placeholders, check-app-claims) must pass for every build and
 * this one is about a particular build.
 *
 *   node scripts/check-launch-build.mjs
 *   node scripts/check-launch-build.mjs --expect launch --app-host https://…
 *
 * With --expect, a build of a different kind is a failure rather than a
 * finding. That is what scripts/launch-build.ps1 passes, so a build that comes
 * out as something other than what was asked for cannot be screenshotted,
 * approved or published by mistake.
 *
 *   node scripts/check-launch-build.mjs --expect launch --app-host https://… \n *        --legal-preview
 *
 * --legal-preview turns one failure into a note: a legal document that is
 * still marked a draft, or still carries [EFFECTIVE_DATE], having reached the
 * build. It is for the local read-through she asked for on 5 November 2026 and
 * for nothing else. THE PUBLISH PROCEDURE NEVER PASSES IT, which is what makes
 * the draft texts unpublishable while they are readable. See section 6 of
 * docs/launch-readiness-2026-11-02.md.
 */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const OUT = "out";
const DEMO = "https://demo.truermeasure.com/";

/** Every exported page, so the footer and the overrides are checked on all. */
function htmlFiles(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (name === "_next") continue;
    if (statSync(path).isDirectory()) found.push(...htmlFiles(path));
    else if (name.endsWith(".html")) found.push(path);
  }
  return found;
}

/** Every file in the build, _next included: a key could leak into a chunk. */
function everyBuiltFile(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) found.push(...everyBuiltFile(path));
    else if (/\.(html|js|css|json|txt|xml|map)$/i.test(name)) found.push(path);
  }
  return found;
}

const args = process.argv.slice(2);
const argOf = (flag) => {
  const i = args.indexOf(flag);
  return i === -1 ? null : args[i + 1] || null;
};
const expected = argOf("--expect");
const appHost = argOf("--app-host");

if (!existsSync(OUT)) {
  console.error("No out/ directory. Run a build first.");
  process.exit(1);
}

const failures = [];
const notes = [];
const fail = (what) => failures.push(what);

const pages = htmlFiles(OUT);
const en = readFileSync(join(OUT, "index.html"), "utf8");
const fr = readFileSync(join(OUT, "fr.html"), "utf8");

/* ── Which build is this ──────────────────────────────────────────────────── */

const hasAmounts = en.includes("CA$47") || en.includes("US$47");
/* WHAT TELLS A REVIEW BUILD FROM A LAUNCH BUILD, rewritten 5 December 2026.
 *
 * It used to be "does the page mention the demo at all", which was a sound
 * signal for as long as only a review build had any reason to. Her instruction
 * that day put a "See a demo" button on the launch pages beside the real
 * buttons, so the mere presence of the URL stopped meaning anything, and this
 * script read the live launch build as a review build and then failed it
 * against the wrong half of its own rules.
 *
 * The honest signal is where the PLAN BUTTONS go, which is the thing the two
 * builds actually differ by. A launch build's plan links carry the currency
 * handoff, because content/app-plans.ts only adds `?currency=` once the app
 * host is set; a review build's buttons are the bare demo URL with no query at
 * all, and the review branch below asserts exactly that. So the parameter is
 * the signal, and it does not care how many other links on the page point at
 * the demo.
 */
const toRegistration = /href="[^"]*[?&]currency=[^"]*"/.test(en);
const kind = !hasAmounts ? "maintenance" : toRegistration ? "launch" : "review";

console.log(`out/ is a ${kind.toUpperCase()} build.`);

if (expected && expected !== kind) {
  fail(`asked for a ${expected} build and got a ${kind} one`);
}

/* ── True of every build ──────────────────────────────────────────────────── */

/* The local country override must never reach a deployed page: it would let
   anyone be shown another country's price from the address bar. Its own
   variable since 2 November (COUNTRY_OVERRIDE in content/app-plans.ts), and
   this is the check that keeps it honest. */
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  if (html.includes("tm-country")) fail(`${page} carries the tm-country override`);
}

/* The signed currency stamp is written per request by the edge function, which
   is the only place the key exists. An exported page is built once and served
   to everyone, so a stamp baked into one would be a single signature handed to
   every visitor, outliving its own expiry. Neither the attribute nor the key
   may appear in a built file.

   The key is read from the sibling secrets folder only to check that it is
   absent from the build. It is never printed, and the check says which file is
   wrong, never what was found. */
const KEY_FILE = resolve(process.cwd(), "..", ".secrets", "currency-link.env");
let signingKey = null;
try {
  const line = readFileSync(KEY_FILE, "utf8")
    .split(/\r?\n/)
    .find((l) => l.startsWith("TM_CURRENCY_KEY="));
  if (line) {
    const value = line.slice("TM_CURRENCY_KEY=".length).trim().replace(/^["']|["']$/g, "");
    if (value) signingKey = value;
  }
} catch {
  /* No key file on this machine is not a problem: the guard below still runs
     for the attribute, and the key cannot leak from a file that is not here. */
}

for (const file of everyBuiltFile(OUT)) {
  const text = readFileSync(file, "utf8");
  if (text.includes("data-tm-cs=")) {
    fail(`${file} carries a signed currency stamp, which only the edge may write`);
  }
  if (signingKey && text.includes(signingKey)) {
    fail(`${file} contains the currency signing key`);
  }
}

/* The legal wall. A build whose Privacy Policy or Terms still say they are a
   draft, or still carry an unfilled placeholder, must not be deployed.

   scripts/check-legal-placeholders.mjs refuses to BUILD such a site, and
   TM_LEGAL_PREVIEW=1 relaxes that so she can read the exact texts at their
   real addresses, which is what she asked for on 5 November 2026. This is
   the other half of that arrangement: the relaxed build still cannot pass
   the check that runs before a deploy. --legal-preview relaxes this one too,
   and the publish procedure never passes it (readiness record, section 6).

   Read from the built html rather than the source, so it holds whatever
   route, import or flag put the text there. */
const legalPreview = args.includes("--legal-preview");
const DRAFT_MARKERS = [
  "DRAFT for counsel",
  "not yet in force",
  "ÉBAUCHE destinée",
  "pas encore en vigueur",
  "[EFFECTIVE_DATE]",
];
const draftPages = [];
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const hit = DRAFT_MARKERS.filter((m) => html.includes(m));
  if (hit.length) draftPages.push(`${page}: ${hit.join(", ")}`);
}
if (draftPages.length) {
  if (legalPreview) {
    for (const d of draftPages) notes.push(`LEGAL PREVIEW, do not deploy: ${d}`);
  } else {
    for (const d of draftPages) {
      fail(`${d} - a legal document that is still a draft reached the build`);
    }
  }
}

/* Her page, in both languages. Named one by one rather than counted, because
   the point of the list is that nothing came off while something else was
   being prepared. */
const mustHold = [
  [en, "s a Truer Measure.", "the English headline"],
  [en, "A note from the founder", "the founder's note (EN)"],
  [en, "Start with Clarity", "Clarity (EN)"],
  /* The headline that used to sit under "Start with Clarity" moved onto the
     paid card on 9 November 2026. Both must hold: the label names the first
     part of the home page, and the promise is the claim the paid plan is sold
     on. Losing either one silently is the thing this list exists to catch. */
  [en, "See what grades don", "the paid promise (EN)"],
  [en, "Continue with Community.", "Community (EN)"],
  [en, "Grow with Proximity.", "Proximity (EN)"],
  [en, "Premium Parents", "Premium Parents (EN)"],
  [en, "Inner Circle", "Inner Circle (EN)"],
  [en, "School &amp; Life", "School &amp; Life (EN)"],
  [en, "One subscription covers one child.", "one child (EN)"],
  /* THE SIDE-BY-SIDE DIFFERENCE CAME OFF, 8 December 2026. Her two sentences,
     one a plan, were required here from 5 December. The pricing section now
     offers one plan, so a comparison has nothing to compare and the block went
     with the free card. The sentences are kept, retired, in
     content/app-plans.ts; what replaced them in this list is the pair of lines
     the single card has to carry instead. */
  [en, "7 days free", "the trial lead (EN)"],
  [en, "Card required, charged on day 7 unless you cancel.", "the trial terms (EN)"],
  [en, "You choose what goes in. Nothing is added without you.", "closing line 1 (EN)"],
  [en, "helps you see the bigger picture.", "closing line 2 (EN)"],
  [fr, "Commencez par la clart", "Clarté (FR)"],
  [fr, "Voyez ce que les notes ne montrent pas.", "the paid promise (FR)"],
  [fr, "Parents Premium", "Parents Premium (FR)"],
  [fr, "Cercle privé", "Cercle privé (FR)"],
  [fr, "cole et vie", "École et vie (FR)"],
  [fr, "Un abonnement couvre un enfant.", "un enfant (FR)"],
  [fr, "7 jours gratuits", "the trial lead (FR)"],
  [fr, "Carte requise, factur", "the trial terms (FR)"],
  [fr, "Rien n", "closing line 1 (FR)"],
  [fr, "portrait d", "closing line 2 (FR)"],
];
for (const [html, needle, what] of mustHold) {
  if (!html.includes(needle)) fail(`${what} is missing`);
}

/* The comparison panel that came off on 2 November, in both languages, and the
   heading she replaced the same day for being too absolute. */
const mustNotHold = [
  [en, "Compare the two plans", "the English comparison panel"],
  [fr, "Comparez les deux forfaits", "the French comparison panel"],
  [en, "None of these receive a grade", "the heading she replaced"],
  [fr, "ne reçoit de note", "the French heading she replaced"],
  [en, "Price to be set", "the old price placeholder"],
  [en, "Price to be confirmed", "an unset currency (EN)"],
  [fr, "Prix", "an unset currency (FR)"],
];
for (const [html, needle, what] of mustNotHold) {
  if (needle === "Prix" ? html.includes("Prix à confirmer") : html.includes(needle)) {
    fail(`${what} is back`);
  }
}

/* ── WHICH REGIONS ARE OPEN, read from the file that decides it ──────────────
 *
 * content/availability.ts holds two switches: whether the euro price is built
 * into the page, and whether the footer carries the EU withdrawal link. Both
 * moved on 5 December 2026 and the withdrawal one moved twice, so the checks
 * below read them instead of restating them. The alternative is a check that
 * has to be edited every time the decision changes, which is how a check ends
 * up asserting last month's policy.
 *
 * Read as text, like the plan labels further down, because this is a .mjs
 * script and that is a TypeScript module. A shape it cannot parse fails loudly
 * rather than defaulting to either answer: a silent default here would mean
 * the build checks nothing and says it checked.
 */
const availabilitySource = readFileSync(
  new URL("../content/availability.ts", import.meta.url),
  "utf8",
);
function availabilityFlag(name) {
  const m = new RegExp(`export const ${name} = (true|false);`).exec(
    availabilitySource,
  );
  if (!m) {
    fail(`content/availability.ts: cannot read ${name}, so the page cannot be checked`);
    return null;
  }
  return m[1] === "true";
}
const showEuWithdrawal = availabilityFlag("SHOW_EU_WITHDRAWAL");
const showEuroPrice = availabilityFlag("SHOW_EURO_PRICE");
notes.push(
  `availability: euro price ${showEuroPrice ? "ON" : "off"}, ` +
    `EU withdrawal link ${showEuWithdrawal ? "ON" : "off"}.`,
);

/* The legal row, which the root layout puts on every page. */
for (const page of pages) {
  if (page.endsWith("404.html") || page.endsWith("_not-found.html")) continue;
  const html = readFileSync(page, "utf8");
  /* Windows gives these paths backslashes, so the separator is normalised
     rather than assumed: out\fr\learn.html is a French page. */
  const route = page.split("\\").join("/");
  const french =
    route.endsWith("/fr.html") ||
    route.includes("/fr/") ||
    route.includes("conditions-d-utilisation") ||
    route.includes("politique-de-confidentialite");
  /* ONE TERMS ADDRESS FOR BOTH LANGUAGES, from 9 November 2026. This used to
     expect /conditions-d-utilisation on a French page. Her instruction took
     that page down until the translation exists, so every page, French
     included, links the English Terms. Restore the French branch the day the
     translation is routed. */
  if (!html.includes("/terms-of-service")) {
    fail(`${page} has no Terms link (/terms-of-service)`);
  }
  if (html.includes('href="/conditions-d-utilisation"')) {
    fail(`${page} links /conditions-d-utilisation, which came down on 9 November 2026`);
  }
  if (!html.includes("billing.stripe.com/p/login/")) {
    fail(`${page} has no manage-or-cancel link`);
  }
  /* THE WITHDRAWAL LINK, CHECKED AGAINST THE DECISION rather than against
     whichever way it was pointing when this line was last edited.

     This check moved twice on 5 December 2026: it required the link, then
     forbade it, then required it again, because the decision behind it moved
     twice in an afternoon. A check that has to be rewritten each time is a
     check that will one day be rewritten wrongly, so it now reads the flag out
     of content/availability.ts and asserts whichever state that file declares.
     Flip the flag and this follows; there is nothing to edit here.

     Why the flag is true today, in short: the live Terms, section 14, name
     "the link at the bottom of every page of truermeasure.com", and a promise
     already made to a subscriber outranks tidying the site for a region that
     cannot sign up. The long version is in content/availability.ts.

     The withdrawal pages themselves are skipped either way. They are built and
     answer whatever the footer does, by her instruction not to delete them,
     and their own hreflang tags name the other language's copy. */
  const isWithdrawPage = /\/(?:fr\/)?withdraw\.html$/.test(route);
  const linksWithdrawal = html.includes(french ? "/fr/withdraw" : "/withdraw");
  if (showEuWithdrawal) {
    if (!linksWithdrawal) fail(`${page} has no withdrawal link`);
  } else if (!isWithdrawPage && /href="\/(?:fr\/)?withdraw"/.test(html)) {
    fail(
      `${page} links the EU withdrawal page, which content/availability.ts ` +
        `turns off (SHOW_EU_WITHDRAWAL)`,
    );
  }
  /* THE RESERVED LEGAL ADDRESSES. Three documents are linked from the app's
     agreement screen and its release check needs all three to answer 200: the
     Terms, the Privacy Policy and the Licence. The Terms answer today. The
     other two do not, and their addresses are reserved rather than filled:

       /privacy, /politique-de-confidentialite     the app's privacy policy
       /licence, /contrat-de-licence               the Licence Agreement

     Each answers 404 until she approves that document's text, and the 404 is
     the gate: a legal link that does not resolve is what keeps public sign-up
     shut until the document a parent agrees to exists. A placeholder would
     answer 200 and satisfy that check while the document did not exist, which
     is why there is none.

     So the fault this catches is a LINK to one of them from a build that does
     not contain it. The footer is on every page, which is exactly where this
     would have gone wrong and how badly. */
  for (const [address, file] of [
    ["/privacy", "privacy.html"],
    ["/politique-de-confidentialite", "politique-de-confidentialite.html"],
    ["/licence", "licence.html"],
    ["/contrat-de-licence", "contrat-de-licence.html"],
  ]) {
    const href = 'href="' + address + '"';
    if (html.includes(href) && !existsSync(join(OUT, file))) {
      fail(`${page} links to ${address}, which this build does not contain`);
    }
  }
  /* /privacy-policy was this route's address while it was unreachable, and
     /license is the American spelling that netlify.toml redirects. Neither is
     an address a page should carry. */
  if (html.includes('href="/privacy-policy"')) {
    fail(`${page} links to /privacy-policy, which was never an address`);
  }
  if (html.includes('href="/license"')) {
    fail(`${page} links to /license; the address is /licence`);
  }
}

/* ── True of a maintenance build ──────────────────────────────────────────── */

if (kind === "maintenance") {
  for (const needle of ["CA$", "US$", "€47", "data-tm-price"]) {
    if (en.includes(needle) || fr.includes(needle)) {
      fail(`a maintenance build carries ${needle}`);
    }
  }
  if (en.includes("__TM_CURRENCY")) {
    fail("a maintenance build carries the before-paint currency script");
  }
  notes.push(
    "No amount, no billing selector and no currency script: this is what " +
      "Netlify builds today and what a maintenance redeploy must stay.",
  );
}

/* ── True of a review or launch build ─────────────────────────────────────── */

/* THE COPY FILE, read once and used twice: the tax sentences just below and the
   button labels further down both come out of it rather than being spelled out
   here. It used to be read at the button labels alone; the tax sentences were
   literals, and on 8 December 2026 they changed (her instruction added ", cancel
   anytime" to each) and this wall failed on a correct build, for the second time
   and for the same reason the comment at the labels already gives. */
const planSource = readFileSync(
  new URL("../content/app-plans.ts", import.meta.url),
  "utf8",
);

/** Every value a field takes in that file, English block first, then French. */
const planField = (name) =>
  [...planSource.matchAll(new RegExp(`^\\s*${name}:\\s*"([^"]+)"`, "gm"))].map((m) => m[1]);

if (kind !== "maintenance") {
  /* All three amounts in the HTML, one shown by CSS from the attribute the
     edge function sets. Her monthly figures of 29 October. */
  /* THE AMOUNTS, as many as content/availability.ts says there should be. Two
     since 5 December 2026: her instruction took the euro row out of the page
     while the European Union is closed to sign-ups, and a euro figure in a
     page anyone can fetch is a published euro price whether or not a
     stylesheet rule reveals it.

     The euro check asserts whichever way the flag points, like the withdrawal
     link above, so neither direction can drift unnoticed. */
  const amounts = [
    ['data-tm-price="CAD"', "CA$47"],
    ['data-tm-price="USD"', "US$47"],
  ];
  for (const [block, amount] of amounts) {
    if (!en.includes(block)) fail(`${block} is missing from the English page`);
    if (!en.includes(amount)) fail(`${amount} is missing from the English page`);
    if (!fr.includes(block)) fail(`${block} is missing from the French page`);
  }
  /* The tax sentence beside the amount, in whatever words the copy gives it.
     CAD and USD are both tax-exclusive, so one string covers both. */
  const taxExclusive = planField("taxExclusive");
  if (taxExclusive.length !== 2) {
    fail(
      `content/app-plans.ts: expected taxExclusive in two languages, found ` +
        `${taxExclusive.length}`,
    );
  } else {
    const [exEn, exFr] = taxExclusive;
    if (!en.includes(exEn)) fail(`CAD/USD tax wording missing (EN): "${exEn}"`);
    if (!fr.includes(exFr)) fail(`CAD/USD tax wording missing (FR): "${exFr}"`);
  }
  for (const [html, lang] of [[en, "EN"], [fr, "FR"]]) {
    for (const needle of ['data-tm-price="EUR"', "€47"]) {
      if (showEuroPrice) {
        if (!html.includes(needle)) {
          fail(`the ${lang} page is missing ${needle}, which SHOW_EURO_PRICE turns on`);
        }
      } else if (html.includes(needle)) {
        fail(
          `the ${lang} page carries ${needle}, which content/availability.ts ` +
            `turns off (SHOW_EURO_PRICE)`,
        );
      }
    }
  }
  if (showEuroPrice) {
    /* Read from the copy for the same reason as the exclusive pair above. */
    const taxInclusive = planField("taxInclusive");
    if (taxInclusive.length !== 2) {
      fail(
        `content/app-plans.ts: expected taxInclusive in two languages, found ` +
          `${taxInclusive.length}`,
      );
    } else {
      const [inEn, inFr] = taxInclusive;
      if (!en.includes(inEn)) fail(`EUR tax wording missing (EN): "${inEn}"`);
      if (!fr.includes(inFr)) fail(`EUR tax wording missing (FR): "${inFr}"`);
    }
  }

  /* WHERE IT IS NOT OPEN YET, her sentence of the same day, with the mailto
     she asked for and no form anywhere near it. */
  if (!en.includes("Not yet available in Qu")) {
    fail("the Québec and EU line is missing (EN)");
  }
  if (!fr.includes("Pas encore offert au Qu")) {
    fail("the Québec and EU line is missing (FR)");
  }
  for (const [html, lang] of [[en, "EN"], [fr, "FR"]]) {
    if (!html.includes("mailto:support@truermeasure.com?subject=")) {
      fail(`the join-the-list mailto is missing (${lang})`);
    }
  }

  /* The billing choice stays; the currency selector must not come back. */
  if (!en.includes("Monthly") || !en.includes("Yearly")) {
    fail("the monthly/yearly selector is missing (EN)");
  }
  if (!fr.includes("Par mois") || !fr.includes("Par ann")) {
    fail("the monthly/yearly selector is missing (FR)");
  }
  for (const [html, lang] of [[en, "EN"], [fr, "FR"]]) {
    if (/data-tm-currency-(?:toggle|control)|aria-label="Currency"/.test(html)) {
      fail(`a currency control is back on the ${lang} page`);
    }
  }

  /* Yearly is computed in the browser when the parent switches, so the yearly
     amount is not in the HTML. What must be in the HTML is the sentence that
     will carry it, which is how a missing translation would show up. */
  if (!en.includes("$1") && !en.includes("a month, paid once a year")) {
    notes.push("The yearly note is built in the browser; checked on screen instead.");
  }

  if (!en.includes("__TM_CURRENCY")) fail("the before-paint currency script is missing");
}

/* ── The buttons ──────────────────────────────────────────────────────────── */

/* THE BUTTON LABELS COME FROM THE COPY, not from this file.
 *
 * They were spelled out here as "Start free|Choose School" until 9 November
 * 2026, when she renamed the free button and this wall failed on a correct
 * build: it was looking for words the site no longer said. A check that has to
 * be edited every time the copy changes will eventually be edited wrongly, or
 * deleted. So the four labels are read out of content/app-plans.ts, which is
 * where they are written, and a build whose buttons do not carry them fails.
 *
 * If the shape of that file changes so the labels cannot be found, this fails
 * loudly rather than quietly passing on nothing.
 *
 * `planSource` and `planField` are declared above, where the tax sentences use
 * them too. */
const planCtas = planField("cta");
/* EXACTLY FOUR, not "at least four", tightened 5 December 2026.
 *
 * It was `< 4`, which meant a fifth `cta:` anywhere in that file passed the
 * guard and then poisoned everything downstream: the four labels are read
 * positionally, so an extra one shifted the French pair out of position and
 * this script reported that it could not find both plan choices on the French
 * home page. That is what happened the moment a "See a demo" button was added
 * with a field called `cta`, and the symptom pointed nowhere near the cause.
 *
 * Four is the real number: free and paid, English and French. Any other count
 * means this file's shape changed and the positional read below is no longer
 * safe, so it stops here instead of guessing. */
/* EXACTLY TWO since 8 December 2026, when her instruction left one offer on
 * the pricing section: "Remove the School card… Show School & Life alone as
 * the single offer." It was four while both plans had a button, and the free
 * pair is now `ctaRetired` in that file, named out of this harvest on purpose.
 *
 * Two is the real number: the paid button, English and French. Any other count
 * means the file's shape changed and the positional read below is no longer
 * safe, so it stops here instead of guessing. */
if (planCtas.length !== 2) {
  fail(
    `content/app-plans.ts: expected exactly two button labels (the paid plan, ` +
      `EN and FR), found ${planCtas.length}: ${planCtas.join(", ")}. A non-plan ` +
      `field called "cta" will do this; name it something else.`,
  );
}
/* `paid: { … cta }`, English block then French. Both labels are used
   together, as alternatives in one pattern, rather than one per page: a label
   is no longer tied to a page now that the hero carries one too. */

const labelAlternatives = planCtas
  .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  .join("|");

/* Every button carrying a plan's label, with where it sits and where it goes.
 *
 * THE LABEL NO LONGER IDENTIFIES A PURCHASE, 18 December 2026. Her brief gave
 * the hero's primary button the paid plan's own label, "Start your free week",
 * pointing at #tiers. So two buttons on the English home page say the same
 * words and only one of them is a way into the app. The href is what tells
 * them apart, and the checks below split on it rather than on the words:
 *
 *   an in-page anchor  → must send a parent to the price, at #tiers
 *   anything else       → must be a real way into the app, with every
 *                         parameter the app needs
 *
 * Matching on the label alone is what made this fail on a correct build the
 * first time, with "a plan button points at #tiers": true, and exactly what
 * she asked for. */
const ctaButtons = (html) =>
  [
    ...html.matchAll(new RegExp(`href="([^"]+)"[^>]*>(?:${labelAlternatives})`, "g")),
  ].map((m) => ({ href: m[1], at: m.index }));

const enCtaButtons = ctaButtons(en);
const buttonHrefs = enCtaButtons.filter((b) => !b.href.startsWith("#")).map((b) => b.href);

if (kind !== "maintenance" && buttonHrefs.length === 0) {
  fail("no button on the EN home page with the plan's label leads out of the page");
}
for (const { href } of enCtaButtons.filter((b) => b.href.startsWith("#"))) {
  if (href !== "#tiers") {
    fail(`a button with the plan's label points at ${href}, not #tiers`);
  }
}

if (kind === "launch") {
  if (!appHost) {
    fail("a launch build needs --app-host, to check the buttons point at it");
  } else {
    const host = appHost.replace(/\/$/, "");
    for (const href of buttonHrefs) {
      if (!href.startsWith(host)) fail(`a plan button points at ${href}, not ${host}`);
      if (!href.includes("currency=")) fail(`${href} does not carry the currency`);
      if (!href.includes("billing=")) fail(`${href} does not carry the billing period`);
    }
    /* THE PLAN, her instruction of 11 November 2026: the paid button carries
       plan=life. The value is read out of PLAN_PARAM in content/app-plans.ts
       rather than written here, for the same reason the labels are: one place
       to change, and a shape change fails loudly instead of passing on
       nothing.

       AND plan=school MUST NOT BE THERE, from 8 December 2026. The free button
       carried it until her instruction took the School card off the pricing
       section, so the assertion is inverted rather than deleted: a page that
       starts offering the free plan again, by whatever accident, fails here
       instead of going out quietly.

       Counted per page rather than matched to a button label, because the
       French labels carry accents and this file cannot assume how they survive
       the export. Each page has exactly one paid button, so one occurrence of
       its value per page is the whole claim. */
    const planBlock = /export const PLAN_PARAM = \{([\s\S]*?)\}/.exec(planSource);
    if (!planBlock) {
      fail("content/app-plans.ts: PLAN_PARAM is missing, so the plan values cannot be checked");
    } else {
      const valueOf = (key) => {
        const m = new RegExp(`${key}:\\s*"([^"]+)"`).exec(planBlock[1]);
        if (!m) fail(`content/app-plans.ts: PLAN_PARAM has no ${key} value`);
        return m ? m[1] : null;
      };
      const paidValue = valueOf("full");
      const freeValue = valueOf("school");
      for (const [html, lang] of [[en, "EN"], [fr, "FR"]]) {
        if (paidValue && !html.includes(`plan=${paidValue}`)) {
          fail(`the ${lang} page's paid button does not carry plan=${paidValue}`);
        }
        if (freeValue && html.includes(`plan=${freeValue}`)) {
          fail(
            `the ${lang} page still carries plan=${freeValue}: the free School ` +
              `choice came off the pricing section on 8 December 2026`,
          );
        }
      }
    }
  }
  /* NOTHING ON THE SITE LINKS THE DEMO, from 8 December 2026.

     This assertion has now been all three things it can be, which is worth
     knowing before anyone changes it a fourth time:

       until 5 Dec   a blanket ban, correct while the PLAN BUTTONS went to the
                     demo: a launch build whose buttons opened a demo took a
                     parent's intent to subscribe to a page where nobody can.
       5 Dec         a requirement, when her instruction added a deliberate
                     "See a demo" button beside the real ones.
       8 Dec         a ban again, and a wider one. Her instruction: "No public
                     demo. Remove every 'See a demo' / 'Voir la démo' button
                     and link to demo.truermeasure.com."

     THE DEMO ITSELF IS UNTOUCHED and still answers. Her instruction is
     explicit: "Don't change or take down demo.truermeasure.com itself: Jolene
     shares it directly when she chooses." This checks the website, not the
     demo.

     EVERY EXPORTED PAGE, not the two the earlier version looked at. The
     instruction says every page, and the whole point of checking is to catch
     the one nobody thought of. */
  const linking = [];
  for (const page of pages) {
    if (readFileSync(page, "utf8").includes("demo.truermeasure.com")) {
      /* Windows gives these paths backslashes; normalise rather than assume. */
      linking.push(page.slice(OUT.length + 1).split("\\").join("/"));
    }
  }
  if (linking.length) {
    fail(
      `${linking.length} page(s) still reach demo.truermeasure.com: ` +
        `${linking.join(", ")}. Her instruction of 8 December 2026 took every ` +
        `link and invitation to the demo off the site.`,
    );
  }
  /* The old note under the plan buttons, "Opens the demo in a new tab.", stays
     banned for its own reason: it described buttons that now go to the app. */
  for (const [html, lang] of [[en, "EN"], [fr, "FR"]]) {
    if (html.includes("Opens the demo") || html.includes("Ouvre la d")) {
      fail(
        `the demo note is still on the ${lang} page: it described plan buttons ` +
          `that now go to the app`,
      );
    }
  }

  /* "WHAT YOU'LL SEE", her instruction of 5 December 2026, on the two product
     pages. The pictures stay: "Keep the still screenshots with their
     'fictional child and family' caption."

     WHAT IS CHECKED HERE CHANGED ON 8 DECEMBER. It used to require the demo
     link and her demo-only sentence beside these frames. Both came off, so
     what is left is the part that is still true: the four screenshots are
     really there, no placeholder came back, and the line saying the child and
     the family are invented is still under them. That line is the one thing on
     this section a parent needs in order to read the pictures correctly. */
  for (const [file, lang, marker, fiction] of [
    ["the-truer-measure.html", "EN", "/demo/1-report-reading.avif", "The child and family are fictional."],
    ["fr/the-truer-measure.html", "FR", "/demo/1-report-reading.avif", "sont fictifs."],
  ]) {
    const path = join(OUT, ...file.split("/"));
    if (!existsSync(path)) {
      fail(`${file} is missing, so the screenshots cannot be checked`);
      continue;
    }
    const html = readFileSync(path, "utf8");
    /* The screenshots themselves, from 5 December 2026. This checked for the
       "Screenshot coming" marker while the frames were empty; she sent the
       four images the same day, so it checks for an image instead. A frame
       that lost its source would be a blank box on a sales page. */
    if (!html.includes(marker)) {
      fail(`the ${lang} product page is not showing the screenshots (${marker})`);
    }
    if (html.includes("Screenshot coming") || html.includes("Capture d’écran")) {
      fail(`the ${lang} product page still shows a screenshot placeholder`);
    }
    if (!html.includes(fiction)) {
      fail(`the ${lang} product page is missing the fictional-family line`);
    }
  }
} else {
  /* Review and maintenance both still go to the demo, and must say so. Her
     brief of 1 November: a discreet indication near the buttons that they
     still open the demo. */
  if (!en.includes("Opens the demo in a new tab.")) fail("the demo note is missing (EN)");
  if (!fr.includes("Ouvre la d")) fail("the demo note is missing (FR)");
  if (!en.includes("They are not in the app at launch.")) {
    fail("the demo-only sentence is missing (EN)");
  }
  if (!fr.includes("au lancement.")) fail("the demo-only sentence is missing (FR)");
  for (const href of buttonHrefs) {
    if (href !== DEMO) fail(`a plan button points at ${href} instead of the demo`);
  }
  if (en.includes("currency=") || fr.includes("currency=")) {
    fail("a demo link carries the currency, which the demo ignores");
  }
}

/* ── The framework, and that the page really carries all of it ───────────── */

/* Her brief of 2 November 2026: the demo's six foundations and twenty-one
   characteristics, "preserving their names, meaning, order and groupings. Do
   not add, remove, merge or substitute them." The names are read out of
   content/framework.ts rather than repeated here, so this cannot drift from
   what the page renders; what it checks is that every one of them survives the
   build, in the right language, and that nothing from the list it replaced is
   still on the page. */
const frameworkSource = readFileSync("content/framework.ts", "utf8");
const items = [...frameworkSource.matchAll(
  /\{\s*id:\s*"([a-z]+)",\s*\n?\s*en:\s*"([^"]+)",\s*\n?\s*fr:\s*"([^"]+)",?\s*\n?\s*\}/g,
)].map((m) => ({ id: m[1], en: m[2], fr: m[3] }));

const esc = (s) => s.replace(/&/g, "&amp;");

if (items.length !== 27) {
  fail(`content/framework.ts parsed as ${items.length} items, expected 27`);
} else {
  const hrcEn = readFileSync(join(OUT, "the-truer-measure.html"), "utf8");
  const hrcFr = readFileSync(join(OUT, "fr", "the-truer-measure.html"), "utf8");
  for (const item of items) {
    if (!hrcEn.includes(esc(item.en))) fail(`"${item.en}" is not on the English page`);
    if (!hrcFr.includes(esc(item.fr))) fail(`"${item.fr}" is not on the French page`);
  }
  /* The four the old list carried and the framework does not have. If one of
     these is back, something was merged or substituted. */
  for (const gone of ["Imagination", "Resilience", "Emotional Intelligence", "Civic-Mindedness"]) {
    if (hrcEn.includes(gone)) fail(`"${gone}" is back on the English page`);
  }
  for (const gone of ["Imagination", "Résilience", "Intelligence émotionnelle", "Sens civique"]) {
    if (hrcFr.includes(gone)) fail(`"${gone}" is back on the French page`);
  }
  /* Her wording of 2 November, which replaced "None of these receive a
     grade…". It introduces the whole section, so it must be above the
     foundations rather than between the two blocks. */
  if (!hrcEn.includes("grades don’t show everything")) {
    fail("her replacement heading is not on the English page");
  } else if (hrcEn.indexOf("grades don’t show everything") >
             hrcEn.indexOf("foundations that outlast school")) {
    fail("the English heading is below the foundations");
  }
  if (!hrcFr.includes("ne montrent pas tout ce dont il est capable")) {
    fail("her replacement heading is not on the French page");
  } else if (hrcFr.indexOf("ne montrent pas tout ce dont il est capable") >
             hrcFr.indexOf("fondements qui durent")) {
    fail("the French heading is below the foundations");
  }
  notes.push(`${items.length} framework entries present in both languages.`);
}

/* The price comes before the button, which is what her 2 November measurement
   was protecting: price, billing period and action inside the first screen of
   a phone, in that order. It is markup order, not CSS, which is what makes it
   checkable here and what keeps the reading order honest.

   IT USED TO COMPARE THE TWO CHOICES, failing if the free card's button came
   before the paid price. Her instruction of 8 December 2026 left one offer on
   the pricing section, so there is no second choice to be above or below.
   What survives is the half that still means something.

   MAINTENANCE BUILDS ARE EXEMPT, fixed 9 November 2026. This loop ran on every
   build and looked for data-tm-price="CAD", which a maintenance build correctly
   does not have: the whole point of that mode is no amounts. So the check
   failed on the only build Netlify made for five weeks, which is worse than no
   check, because a wall that cries wolf on the normal case is a wall people
   learn to ignore. It now runs where the plan cards are supposed to exist. */
/* THE BUTTON HERE IS THE CARD'S, not the hero's, 18 December 2026. Both carry
   the same label now, so the one that buys something is picked out by its
   href, the same way as above. The hero's anchor is deliberately above the
   price: that is what it is for. */
for (const [html, lang] of kind === "maintenance"
  ? []
  : [[en, "EN"], [fr, "FR"]]) {
  const paidPrice = html.indexOf('data-tm-price="CAD"');
  const leaving = ctaButtons(html).filter((b) => !b.href.startsWith("#"));
  const button = leaving.length ? leaving[0].at : -1;
  if (paidPrice === -1 || button === -1) {
    fail(`cannot find the price and the button on the ${lang} home page`);
  } else if (paidPrice > button) {
    fail(`the price is below the button in the ${lang} markup`);
  }
}

/* ── The action first, on each offer destination ──────────────────────────── */

/* Her brief of 2 November: "When someone clicks the navigation options shown
   in my screenshot, the relevant action must appear first." Checked as source
   order, which is what a screen reader and a keyboard follow as well as the
   eye. */
/* The first heading the MDX body renders; the written explanation starts
   there. Named explicitly so the check cannot pass by finding nothing. */
const MDX_BODY = '<h2 class="font-heading mt-12';
const actionFirst = [
  ["the-truer-measure.html", 'id="plans"', "Grades tell a story", "the plan cards"],
  ["fr/the-truer-measure.html", 'id="plans"', "Les notes racontent", "the plan cards"],
  ["learn.html", "Join the Waitlist", MDX_BODY, "the waitlist"],
  ["fr/learn.html", "Rejoignez la liste", MDX_BODY, "the waitlist"],
  ["inner-circle.html", ">Apply<", MDX_BODY, "the application"],
  ["fr/inner-circle.html", "Faites une demande", MDX_BODY, "the application"],
];
for (const [page, action, explanation, what] of actionFirst) {
  const html = readFileSync(join(OUT, ...page.split("/")), "utf8");
  const a = html.indexOf(action);
  const e = html.indexOf(explanation);
  if (a === -1) fail(`${page}: ${what} is missing`);
  else if (e === -1) fail(`${page}: cannot find the explanation to compare against`);
  else if (a > e) fail(`${page}: ${what} comes after the explanation`);
}

/* ── The gift page ───────────────────────────────────────────────────────── */

/* /gift, her brief of 23 December 2026: one month or one year of School & Life
   bought for somebody else's child, paid once, through four Stripe Payment
   Links she created.

   Three things can go wrong on that page that nothing else here would catch,
   and all three end with a stranger paying money.

     1. A PAYMENT LINK BREAKS. There is no form and no function behind the
        page; the link IS the checkout, so a mistyped or dropped one is a sale
        that silently cannot happen, with nothing in any log to say so.

     2. A PRICE STOPS MATCHING STRIPE. The amounts in content/gift.ts describe
        what those links charge; the subscription prices they were set from are
        in content/app-prices.ts. The two files have no reason to know about
        each other, so they are compared here. A page quoting CA$47 beside a
        link that charges something else is the worst kind of wrong, because
        the buyer only finds out at Stripe's own checkout.

     3. THE PRODUCT GETS CALLED AN APP. Her instruction is that it is "an
        online tool for parents", never "an app" or "a software". The one
        allowed "app" on the page is inside app.truermeasure.com, which is an
        address and not a description, so it comes out before the test. */
{
  const giftPath = join(OUT, "gift.html");
  if (!existsSync(giftPath)) {
    fail("gift.html is missing from the build");
  } else {
    const giftSource = readFileSync(
      new URL("../content/gift.ts", import.meta.url),
      "utf8",
    );
    const offers = [
      ...giftSource.matchAll(
        /term:\s*"([^"]+)",\s*label:\s*"([^"]+)",\s*amount:\s*([\d.]+),\s*display:\s*"([^"]+)",\s*href:\s*"([^"]+)"/g,
      ),
    ].map((m) => ({
      term: m[1],
      label: m[2],
      amount: Number(m[3]),
      display: m[4],
      href: m[5],
    }));

    /* FOUR, not "at least four": two regions times two lengths. Any other
       count means the file's shape changed and everything below it is reading
       the wrong thing, so it stops here rather than passing on part of it. */
    if (offers.length !== 4) {
      fail(
        `content/gift.ts: expected four gift offers (two regions, one month ` +
          `and one year each), found ${offers.length}. If the shape of that ` +
          `file changed, this check cannot see the prices or the links.`,
      );
    } else {
      const gift = readFileSync(giftPath, "utf8");

      /* The site's own prices, per currency, read where they are written. */
      const priceSource = readFileSync(
        new URL("../content/app-prices.ts", import.meta.url),
        "utf8",
      );
      const rows = [
        ...priceSource.matchAll(
          /\{\s*code:\s*"(CAD|USD)",\s*symbol:\s*"([^"]+)",\s*amount:\s*([\d.]+)/g,
        ),
      ].map((m) => ({ code: m[1], symbol: m[2], amount: Number(m[3]) }));
      const discountMatch = /export const YEARLY_DISCOUNT = ([\d.]+);/.exec(planSource);

      if (rows.length < 2 || !discountMatch) {
        fail(
          "cannot read the Canadian and United States prices or the yearly " +
            "discount, so the gift amounts cannot be checked against them",
        );
      } else {
        const discount = Number(discountMatch[1]);
        const yearly = (monthly) =>
          Math.round(monthly * 12 * (1 - discount) * 100) / 100;
        const printed = (symbol, amount) =>
          symbol + (Number.isInteger(amount) ? String(amount) : amount.toFixed(2));

        for (const offer of offers) {
          const row = rows.find((r) => offer.display.startsWith(r.symbol));
          if (!row) {
            fail(
              `the gift price ${offer.display} uses a currency symbol that is ` +
                `not one of the site's own`,
            );
            continue;
          }
          const expected = offer.term === "1 year" ? yearly(row.amount) : row.amount;
          if (offer.amount !== expected) {
            fail(
              `the ${offer.term} gift in ${row.code} charges ${offer.amount}, ` +
                `but the site's own price is ${expected}. Change it in Stripe ` +
                `first, then in content/gift.ts; never the other way round.`,
            );
          }
          if (offer.display !== printed(row.symbol, offer.amount)) {
            fail(
              `the gift page prints ${offer.display} for an amount of ` +
                `${offer.amount}`,
            );
          }
          /* The link and the price have to be on the page together: either one
             without the other is a button whose cost nobody can read. */
          const links = gift.split(offer.href).length - 1;
          if (links === 0) fail(`gift.html is missing the ${offer.term} ${row.code} payment link`);
          if (!gift.includes(offer.display)) {
            fail(`gift.html does not print ${offer.display}`);
          }
          if (!gift.includes(offer.label)) {
            fail(`gift.html does not name the ${offer.label} option`);
          }
        }
      }

      /* ONE REGION IS SHOWN, NOT TWO, from 23 December 2026. Her brief:
         "show only the visitor's local currency using the site's existing
         currency detection (data-tm-currency, same mechanism as the main
         pricing section on /)", and no switcher on this page.

         Three things have to hold together for that to work, and each of
         them is in a different file, which is why they are checked here:

           the cards carry data-tm-price, one per currency
           app/globals.css hides those and reveals the matching one
           a page with no attribute at all still shows United States prices

         Lose any one and the page either shows both regions to everybody or,
         worse, shows no prices at all while still looking finished. */
      for (const currency of ["CAD", "USD"]) {
        const marks = gift.split(`data-tm-price="${currency}"`).length - 1;
        if (marks !== 1) {
          fail(
            `gift.html carries data-tm-price="${currency}" ${marks} time(s), ` +
              `expected exactly one. Without it both regions show at once.`,
          );
        }
      }
      {
        /* The stylesheet is read as source rather than out of the build's
           hashed CSS file, which Tailwind rewrites on every change. What is
           being checked is the rule somebody could delete, and that is here. */
        const css = readFileSync(
          new URL("../app/globals.css", import.meta.url),
          "utf8",
        );
        if (!/\[data-tm-price\]\s*\{\s*display:\s*none/.test(css)) {
          fail("app/globals.css no longer hides [data-tm-price], so every region shows at once");
        }
        if (!css.includes('html:not([data-tm-currency]) [data-tm-price="USD"]')) {
          fail(
            "app/globals.css has no fallback for a page with no currency " +
              "attribute, so a visitor the edge function cannot place would " +
              "see no gift prices at all",
          );
        }
      }

      /* What the parent needs, which is the only part of this that happens off
         this site. Without either half the code arrives with nowhere to go. */
      if (!gift.includes("app.truermeasure.com")) {
        fail("gift.html does not say where the parent redeems the code");
      }
      if (!gift.includes("Have a code?")) {
        fail('gift.html does not name the "Have a code?" field the parent uses');
      }

      /* "An online tool for parents", and never an app or a software. */
      const footerAt = gift.indexOf("<footer");
      const words = (footerAt === -1 ? gift : gift.slice(0, footerAt))
        .replace(/<script[\s\S]*?<\/script>/g, " ")
        .replace(/<[^>]+>/g, " ")
        .split("app.truermeasure.com")
        .join(" ");
      const banned = /\b(an app|the app|this app|our app|a software|the software)\b/i.exec(words);
      if (banned) {
        fail(
          `gift.html calls the product "${banned[1]}". Her instruction of ` +
            `23 December 2026: it is "an online tool for parents".`,
        );
      }

      notes.push(`gift: ${offers.length} payment links, prices match the site's.`);
    }
  }
}

/* Where the founder's note sits on each home page.
   Compared inside the rendered body only: the React payload at the foot of the
   file repeats every string in source order, so searching the whole file would
   compare the page against its own serialisation.

   THE TWO PAGES NO LONGER AGREE, and that is deliberate. Her brief of
   2 November 2026 put the note last on both. Her brief of 18 December 2026
   reversed it for the English page only: "so parents feel understood, see the
   product, and meet the founder before hitting the pricing card", with /fr
   explicitly left alone. So each page is held to its own order. */

/* FRENCH: the note closes the page, after both offer sections. */
{
  const html = readFileSync(join(OUT, "fr.html"), "utf8");
  const footer = html.indexOf("<footer");
  const body = footer === -1 ? html : html.slice(0, footer);
  const n = body.indexOf("Un mot de la fondatrice");
  const o = body.lastIndexOf("açonner la suite");
  if (n === -1) fail("fr.html: the founder's note is not in the rendered page");
  else if (o === -1) fail("fr.html: the offers are not in the rendered page");
  else if (n < o) fail("fr.html: the founder's note is still above the offers");
}

/* ENGLISH: walkthrough, then the note, then the price, then Community. The
   whole of the 18 December restructure is that sequence, so it is checked as a
   sequence: a later edit that drops the video, or quietly returns the note to
   the bottom of the page, fails here rather than going live unnoticed.

   Markup order, not CSS, which is what a screen reader and a keyboard follow
   as well as the eye.

   MAINTENANCE BUILDS ARE EXEMPT, for the same reason as the price check above:
   that mode carries no amounts, so data-tm-price is correctly absent. */
if (kind !== "maintenance") {
  const footer = en.indexOf("<footer");
  const body = footer === -1 ? en : en.slice(0, footer);
  const order = [
    ["the walkthrough video", body.indexOf("youtube-nocookie.com/embed/")],
    ["the founder's note", body.indexOf("A note from the founder")],
    ["the price", body.indexOf('data-tm-price="CAD"')],
    ["the Community section", body.lastIndexOf("Help shape what")],
  ];
  const missing = order.filter(([, at]) => at === -1).map(([what]) => what);
  if (missing.length) {
    fail(`index.html: cannot find ${missing.join(", ")} in the rendered page`);
  } else {
    for (let i = 1; i < order.length; i += 1) {
      if (order[i][1] < order[i - 1][1]) {
        fail(`index.html: ${order[i][0]} comes before ${order[i - 1][0]}`);
      }
    }
  }
}

/* ── robots.txt and sitemap.xml, and that the sitemap matches the site ────── */

/* Her instruction of 5 December 2026 added both; they answered 404 until then.
 *
 * The reason this check exists is that app/sitemap.ts has to list its routes
 * by hand, because Next cannot enumerate a static export's pages from inside
 * that function. A hand-written list of routes beside a generated set of pages
 * drifts the first time someone adds a page, and the failure is silent: the
 * page simply never gets crawled. So the two are compared in both directions,
 * with a named list of deliberate omissions in between. */
{
  const robotsPath = join(OUT, "robots.txt");
  const sitemapPath = join(OUT, "sitemap.xml");

  if (!existsSync(robotsPath)) fail("robots.txt is missing from the build");
  else {
    const robots = readFileSync(robotsPath, "utf8");
    if (!robots.includes("Sitemap: https://truermeasure.com/sitemap.xml")) {
      fail("robots.txt does not point at the sitemap");
    }
    if (/^\s*Disallow:\s*\/\s*$/m.test(robots)) {
      fail("robots.txt disallows the whole site");
    }
  }

  if (!existsSync(sitemapPath)) fail("sitemap.xml is missing from the build");
  else {
    const xml = readFileSync(sitemapPath, "utf8");
    const listed = new Set(
      [...xml.matchAll(/<loc>https:\/\/truermeasure\.com([^<]*)<\/loc>/g)].map(
        (m) => (m[1] === "" ? "/" : m[1]),
      ),
    );

    /* Every exported page should be listed, or named as an omission. The two
       error pages are neither: nobody sitemaps a 404.

       SITEMAP_OMITS is read out of app/sitemap.ts as text, the way the plan
       labels and the availability flags are, because this is a .mjs script and
       that is a TypeScript module. A shape it cannot parse fails loudly rather
       than defaulting to an empty list, which would turn every deliberate
       omission into a reported fault. */
    const sitemapSource = readFileSync(
      new URL("../app/sitemap.ts", import.meta.url),
      "utf8",
    );
    const omitsBlock = /export const SITEMAP_OMITS = \[([\s\S]*?)\]/.exec(sitemapSource);
    if (!omitsBlock) {
      fail("app/sitemap.ts: cannot read SITEMAP_OMITS, so the sitemap cannot be checked");
    }
    const omitted = new Set(
      omitsBlock ? [...omitsBlock[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]) : [],
    );
    const skip = new Set(["/404", "/_not-found"]);
    for (const page of pages) {
      const route = page
        .split("\\")
        .join("/")
        .replace(/^out\//, "/")
        .replace(/\.html$/, "")
        .replace(/^\/index$/, "/");
      if (skip.has(route)) continue;
      if (omitted.has(route)) continue;
      if (!listed.has(route)) {
        fail(
          `${route} is exported but not in sitemap.xml. Add it to PAGES in ` +
            `app/sitemap.ts, or to SITEMAP_OMITS if that is on purpose.`,
        );
      }
    }

    /* And nothing listed may be missing from the build: a sitemap entry for a
       page that does not exist is a 404 handed to a crawler. */
    for (const route of listed) {
      const file = route === "/" ? "index.html" : route.slice(1) + ".html";
      if (!existsSync(join(OUT, ...file.split("/")))) {
        fail(`sitemap.xml lists ${route}, which this build does not contain`);
      }
    }

    /* The French pages are the half a crawler cannot guess. */
    for (const route of ["/fr", "/fr/the-truer-measure", "/fr/learn"]) {
      if (!listed.has(route)) fail(`sitemap.xml is missing the French page ${route}`);
    }
    notes.push(`sitemap: ${listed.size} urls, ${omitted.size} deliberate omissions.`);
  }
}

/* ── The forms, untouched ─────────────────────────────────────────────────── */

for (const [html, lang] of [[en, "EN"], [fr, "FR"]]) {
  if (!html.includes("waitlist-elite-learning-leaders")) {
    fail(`the Premium Parents waitlist tag is missing (${lang})`);
  }
  if (!html.includes("applied-inner-circle")) {
    fail(`the Inner Circle application tag is missing (${lang})`);
  }
}

/* ── Report ───────────────────────────────────────────────────────────────── */

for (const note of notes) console.log(`  note: ${note}`);

if (failures.length) {
  console.error(`\n${failures.length} problem(s):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`  ${pages.length} pages checked, nothing wrong.`);
