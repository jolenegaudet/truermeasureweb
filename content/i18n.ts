/**
 * Two languages, one brand.
 *
 * Jolene's ruling, 1 October 2026: the French site is Truer Measure in French,
 * not a second brand. She owns justemesure.ca, which forwards to
 * truermeasure.com/fr rather than carrying a name of its own. (The domain was
 * reported as justevaleur.ca on 1 October and corrected the next day; that one
 * belongs to someone else, and "valeur" is the accounting term for fair value.
 * "Mesure" is both the real domain and the direct counterpart of "Measure".)
 *
 * WHY FRENCH PAGES ARE ROUTES AND NOT NEXT'S LOCALES
 * next.config.ts sets output: "export". Next's built-in locale routing needs
 * middleware, and a static export cannot have middleware. So French pages are
 * real pages under /fr.
 *
 * WHY THE PATHS MIRROR THE ENGLISH ONES
 * /fr/the-truer-measure, not /fr/la-juste-mesure. The toggle is then "add or
 * remove the /fr prefix", with no table of page pairs to keep in step, and any
 * page added later gets a working toggle without being registered anywhere.
 * The product names stay English because the brand does.
 */

export type Locale = "en" | "fr";

export const LOCALE_PREFIX = "/fr";

/**
 * Pages whose French URL is a French phrase rather than /fr + the English path.
 * The Terms are one, by Jolene's naming: a parent reading a contract in French
 * should see a French address. Each entry is a path the prefix rule cannot
 * derive, so keep this list as short as it is.
 */
export const FRENCH_PATHS: Record<string, string> = {
  "/terms-of-service": "/conditions-d-utilisation",
  // A legal document is found by its own name, so these sit outside /fr.
  //
  // TWO PRIVACY POLICIES, TWO ADDRESSES. Her decision, 5 November 2026: "Pour
  // les adresses, je retiens /privacy pour la politique du produit et
  // /privacy/website pour celle du site." The product policy is the document a
  // parent agrees to, covering their child's records, and it is what the
  // customer app's consent screen links to. The website policy covers the
  // forms, the Kit list and Plausible, and nothing else.
  //
  // /privacy is RESERVED and answers 404 until the product policy's text is
  // approved. That is deliberate: the app's release check refuses a legal link
  // that does not answer 200, so the 404 is the gate holding public sign-up
  // shut until the document a parent agrees to actually exists.
  "/privacy": "/politique-de-confidentialite",
  // The French side of /privacy/website. She named the English pair and
  // validated this one: "Je valide les quatre adresses proposees, y compris le
  // nom site-web."
  //
  // PUBLISHED 6 NOVEMBER 2026, both languages, effective that day, on her
  // approval. It routed at /privacy-policy while it was unreachable and was
  // never published there, so no redirect is owed.
  "/privacy/website": "/politique-de-confidentialite/site-web",
  // The End-User Licence Agreement, her validation of 5 November 2026: "Je
  // valide /licence, /contrat-de-licence et la redirection de /license vers
  // /licence." The app's agreement screen links it as TM_LICENCE_URL and its
  // release check needs it to answer 200, alongside the Terms and the Policy.
  //
  // RESERVED, AND 404 TODAY IN BOTH LANGUAGES. The document does not exist in
  // this repository: the only draft is outside it, in the counsel package, as
  // "Draft 1.2 for counsel, 2 November 2026. Not approved, not published."
  // Her decision of 6 November 2026 is that it launches in English only, so
  // the French side stays reserved and unbuilt: see ENGLISH_ONLY_PATHS below.
  //
  // /licence and not /license: this repository uses the Canadian spelling and
  // nothing else, 13 times against zero. netlify.toml redirects the American
  // spelling, because a 404 on a legal document is the worst 404 on the site.
  "/licence": "/contrat-de-licence",
};
const ENGLISH_PATHS: Record<string, string> = Object.fromEntries(
  Object.entries(FRENCH_PATHS).map(([en, fr]) => [fr, en]),
);

/**
 * ADDRESSES THAT EXIST IN ENGLISH ONLY. Her decision, 6 November 2026: "We are
 * launching without a french version."
 *
 * The names above stay reserved, because she validated all four of them and a
 * French version may still be written. What changes is what the site CLAIMS: no
 * language toggle and no fr hreflang for these two, because both would send a
 * reader, or Google, to a page that answers 404.
 *
 * This is the product's policy and the Licence. The Terms and the website's
 * policy are bilingual and are not in here. The French site stays live, so a
 * French-speaking parent will read French Terms beside an English Licence and an
 * English product policy. That mismatch is counsel question 1b and is not
 * settled by this file; what this file does is stop the site from implying the
 * French versions are there.
 *
 * scripts/check-legal-placeholders.mjs carries the matching exception, by
 * filename rather than by address. Two entries in two places: if a French
 * version is written, both have to lose it.
 */
/* THE TERMS JOINED THIS SET ON 9 NOVEMBER 2026, on her instruction: "Take
   /conditions-d-utilisation down until the French translation exists." The
   French path stays in FRENCH_PATHS above, reserved for the translation, so
   what changed is what the site CLAIMS exists, not what is set aside. */
export const ENGLISH_ONLY_PATHS = new Set([
  "/terms-of-service",
  "/privacy",
  "/licence",
  // /watch, the shareable video page of 17 December 2026: English only, no
  // French twin, so no toggle and no fr hreflang.
  "/watch",
  // /gift, the one-time gift page of 23 December 2026. English only for the
  // same reason, and with one of its own: the gift codes are emailed by hand,
  // in English, so a French page would promise a French transaction nobody is
  // set up to complete.
  "/gift",
]);

/**
 * The locale a path belongs to: everything under /fr, plus the French paths
 * above. Getting this wrong puts an English nav and footer on a French page.
 */
export function localeFromPath(pathname: string): Locale {
  if (pathname === LOCALE_PREFIX || pathname.startsWith(LOCALE_PREFIX + "/")) return "fr";
  return pathname in ENGLISH_PATHS ? "fr" : "en";
}

/**
 * The same page in the other language, or null when there is no such page.
 * Callers must handle null: the nav hides the toggle rather than linking a 404.
 */
export function otherLocalePath(pathname: string): string | null {
  if (ENGLISH_ONLY_PATHS.has(pathname)) return null;
  if (pathname in FRENCH_PATHS) return FRENCH_PATHS[pathname];
  if (pathname in ENGLISH_PATHS) return ENGLISH_PATHS[pathname];
  if (localeFromPath(pathname) === "fr") {
    const rest = pathname.slice(LOCALE_PREFIX.length);
    return rest === "" ? "/" : rest;
  }
  return pathname === "/" ? LOCALE_PREFIX : LOCALE_PREFIX + pathname;
}

/** A path in a given locale, for links written once and used in both. */
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  if (path in FRENCH_PATHS) return FRENCH_PATHS[path];
  return path === "/" ? LOCALE_PREFIX : LOCALE_PREFIX + path;
}

/**
 * hreflang pairs for one page, given its English path. Google then reads the
 * two as one page in two languages rather than as duplicates competing.
 *
 * The canonical has to be the page's OWN url, which is why the locale is a
 * parameter. A French page that declares the English page as its canonical is
 * telling Google to drop it, and the French site would never be indexed.
 */
export function alternatesFor(englishPath: string, locale: Locale = "en") {
  /* No fr alternate for a document that exists in English only. An hreflang
     pointing at a 404 is a broken alternate and is reported as one. */
  const languages = ENGLISH_ONLY_PATHS.has(englishPath)
    ? { en: englishPath }
    : { en: englishPath, fr: localePath("fr", englishPath) };
  return {
    canonical: localePath(locale, englishPath),
    languages,
  };
}

/**
 * THE FOUR TERMS, dictated by Jolene on 2 October 2026. These are the names, in
 * both languages, and nothing should paraphrase them:
 *
 *   Start Here      Commencez ici
 *   The Truer Measure(TM)        La juste mesure
 *   Premium Parents Parents Premium
 *
 * The second term was "The Hidden Report Card(TM) / Le rapport caché" until
 * 9 November 2026, when she renamed the product: "I kind of changed it to The
 * Truer Measure™, so that needs to change everywhere on the site." The old
 * name is dead in both languages and must not come back. The route followed it
 * to /the-truer-measure later the same day, with permanent redirects from the
 * old pair in netlify.toml; see the note at the top of
 * app/the-truer-measure/page.tsx.
 *
 * THE THIRD TERM WAS RENAMED ON 5 DECEMBER 2026, her instruction: "Rename
 * 'Elite Parents' to 'Premium Parents'… In French, replace 'Parents Élites'…
 * with 'Parents Premium'." Both old names are dead and must not come back:
 *
 *   Elite Parents   Parents Élites      dead, 5 December 2026
 *   Parents leaders Des parents d'exception, leaders de l'apprentissage
 *
 * The French had been "Parents leaders" until 29 October 2026, when she
 * corrected it to "Parents Élites" ("Use exactly “Parents Élites”, replacing
 * “Parents Leaders” and other outdated variants wherever they name this
 * offer"). That correction is now itself superseded; the instruction it gave,
 * to use one name wherever the offer is named, still stands.
 *
 * WHAT DID NOT CHANGE WITH THE NAME. The waitlist is still a waitlist: "Join
 * the waitlist" is the button in both languages, and the "by application" and
 * "See if you're a fit" wording came OFF this offer the same day. Those belong
 * to Inner Circle, which is a separate offer and keeps its name, its Apply
 * button and its apply-only process. The GoHighLevel tag behind the form is
 * unchanged and deliberately so: it is where the existing contacts are.
 *
 *   Inner Circle    Cercle privé
 *
 * She wrote the trademark on the English and not on the French, so the French
 * name carries no (TM). The mark is claimed in English.
 *
 * Two earlier French names are dead and must not come back. "Apprendre du
 * Salon" she rejected outright. "Entre parents" she rejected because it makes
 * membership mean parenthood, which writes her out of her own room: she is not
 * a parent. The same flaw was in two body lines, now fixed.
 */
export const tiers = {
  en: {
    one: ["A Truer", "Measure"],
    oneFlat: "A Truer Measure",
    two: ["Premium", "Parents"],
    twoFlat: "Premium Parents",
    three: ["Inner", "Circle"],
    threeFlat: "Inner Circle",
  },
  fr: {
    one: ["Une Juste", "Mesure"],
    oneFlat: "Une Juste Mesure",
    two: ["Parents", "Premium"],
    twoFlat: "Parents Premium",
    three: ["Cercle", "privé"],
    threeFlat: "Cercle privé",
  },
} as const;

/**
 * The document the product produces. Named, not paraphrased.
 *
 * RENAMED 9 November 2026, her instruction: "it says The Hidden Report Card™.
 * I kind of changed it to The Truer Measure™, so that needs to change
 * everywhere on the site."
 *
 * The French is her own: /fr already carried "la juste mesure" in the home
 * headline, the footer brand ("Une Juste Mesure"), the tagline and the tier
 * name, and justemesure.ca is hers. So the French name is not a new
 * translation, it is the phrase the French site was already using for the same
 * idea. Her rule of 2 October stands: the mark is claimed in English, so the
 * French name carries no trademark symbol.
 *
 * Nothing imports this; the nav reads shell[locale].nav instead. It is kept
 * because it is the one place the pair is stated side by side.
 */
export const productName = { en: "The Truer Measure", fr: "La juste mesure" } as const;

export const shell = {
  en: {
    // Empty since 1 October 2026: the French site shipped, so announcing it as
    // coming was no longer true, and the FR toggle sits in the nav below it.
    // The mechanism stays for the next announcement.
    banner: "",
    brand: "Welcome to the Truer Measure of your child!",
    nav: {
      start: "Start Here",
      hiddenReportCard: "The Truer Measure™",
      learn: "Premium Parents",
      innerCircle: "Inner Circle",
    },
    toggle: { label: "FR", aria: "Voyez cette page en français" },
    footer: {
      brand: "A Truer Measure™",
      tagline: "The Truer Measure of a Child!",
      follow: "Follow along",
      terms: "Terms of Service",
      /* No note on an English page: the document is in English and the link
         says so by saying nothing. The field exists in both languages so the
         footer can read it without a locale test; see the French one. */
      termsNote: "",
      termsPath: "/terms-of-service",
      /* THE FOOTER NOW LINKS THE PRODUCT POLICY, her instruction of 4 December
         2026: "Point the footer's privacy link at the real product privacy
         policy at /privacy, on the English pages and the French pages."

         It pointed at /privacy/website from 6 November, when the website's own
         policy was the only one published, and the label was qualified
         ("Website Privacy Policy") for a reason the comment here used to give:
         a reader who clicks a bare "Privacy Policy" reasonably expects the one
         about their child's records, and that document was held back.

         It is published now, at /privacy since 9 November, so the expectation
         and the destination agree and the qualifier comes off. "Privacy Policy"
         is the document's own title, not new copy.

         The website's own policy is still at /privacy/website and still
         published. It is no longer linked from the footer, only from its French
         counterpart and by address. */
      privacy: "Privacy Policy",
      privacyPath: "/privacy",
      // Online cancellation, through the Stripe customer portal. California
      // Bus. & Prof. Code 17602(d) requires it for an online sign-up.
      manage: "Manage or cancel your membership",
      // The EU directive's own suggested label.
      withdraw: "Withdraw from contract here",
      withdrawPath: "/withdraw",
      rights: "Truer Measure™. All rights reserved.",
    },
  },
  fr: {
    // Nothing to announce to someone already reading the French site.
    banner: "",
    brand: "Bienvenue à la juste mesure de votre enfant !",
    nav: {
      start: "Commencez ici",
      hiddenReportCard: "La juste mesure",
      learn: "Parents Premium",
      innerCircle: "Cercle privé",
    },
    toggle: { label: "EN", aria: "View this page in English" },
    footer: {
      brand: "Une Juste Mesure",
      tagline: "La juste mesure d’un enfant !",
      follow: "Suivez-nous",
      /* THE LABEL SAYS WHAT OPENS, her instruction of 5 December 2026: "On the
         French pages, the footer link 'Conditions d'utilisation' goes to the
         English terms page. Relabel it 'Terms of Service (English)' and add
         one short French note next to it: 'Une version francaise s'en vient.'"

         It read "Conditions d'utilisation" from the day the footer was written,
         and had pointed at the English document since 9 November, when the
         French Terms came down and the translation did not exist. So a French
         reader was promised a French contract by the label and handed an
         English one by the link. The label is now in English because the
         document is, which is the whole point: the language of the label is
         the warning.

         THE NOTE IS NAVIGATION COPY, NOT LEGAL TEXT. Her instruction the same
         day: "Don't write or translate any legal text." Both strings are hers,
         word for word, and nothing here paraphrases, summarises or translates a
         line of the Terms. The document itself already says a French version
         will follow, in its own section 13, and that sentence is untouched.

         Change both the day content/conditions-d-utilisation.mdx is routed:
         the label goes back to "Conditions d'utilisation", the note goes to
         "", and termsPath goes to the French route. */
      terms: "Terms of Service (English)",
      termsNote: "Une version française s’en vient.",
      termsPath: "/terms-of-service",
      /* POINTS AT THE ENGLISH DOCUMENT, 4 December 2026, the same way termsPath
         above does and for the same reason: her instruction was to point this
         link at /privacy on the French pages too, and the French translation of
         the product policy does not exist yet. content/i18n.ts drops the French
         alternate for /privacy, so nothing claims otherwise.

         The label loses the "du site web" qualifier with the English one, since
         this is no longer the site's own policy. There is no approved French
         title for the product policy, so this is its plain French name. */
      privacy: "Politique de confidentialité",
      privacyPath: "/privacy",
      manage: "Gérez ou annulez votre adhésion",
      withdraw: "Rétractez-vous de votre contrat ici",
      withdrawPath: "/fr/withdraw",
      rights: "Truer Measure™. Tous droits réservés.",
    },
  },
} as const;
