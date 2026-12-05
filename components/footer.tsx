"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SocialLinks } from "@/components/social-links";
import { SHOW_EU_WITHDRAWAL, SUPPORT_EMAIL } from "@/content/availability";
import { MANAGE_URL } from "@/content/manage-url";
import { localeFromPath, shell } from "@/content/i18n";

/**
 * The footer is in the root layout, so everything here appears on every page.
 * That is why the social links live here rather than in a section of the home
 * page: Jolene asked for them on all pages, 1 October 2026.
 *
 * Client-side only so it can read the locale from the path, the same way the
 * nav does. Nothing here needs the server.
 *
 * The legal row carries three obligations rather than decoration:
 *   Terms              published 30 September 2026 as interim terms, by her
 *                      decision, because the checkout was live without any.
 *   Manage or cancel   online cancellation, through the Stripe customer portal.
 *   Withdraw           the EU withdrawal function. OFF since 5 December 2026,
 *                      because sign-up refuses the EU; see the note at the
 *                      link itself and content/availability.ts.
 *   Privacy            the PRODUCT Privacy Policy at /privacy, since her
 *                      instruction of 4 December 2026. This is the document a
 *                      parent agrees to about their child's records: where they
 *                      are stored, the AI model, export and deletion.
 * Each one points at its own language, except where the French document does
 * not exist yet; content/i18n.ts says which and why.
 *
 * It used to read PRIVACY_PATH from content/first-to-know.ts, which pointed at
 * the WEBSITE policy and was conditional on a flag, because the product's
 * policy was held back and /privacy answered 404. Both of those are history:
 * /privacy has been published since 9 November 2026. So the path now comes from
 * the same footer block as the other links, and PRIVACY_PATH goes back to being
 * what its own file says it is, the link in the email signup's consent line.
 */
export default function Footer() {
  const locale = localeFromPath(usePathname() || "/");
  const t = shell[locale].footer;

  const link = "text-subdued no-underline hover:text-parchment";

  return (
    <footer className="bg-bark px-6 py-12 md:px-10 md:py-[64px]">
      {/* Stacked and centred on a phone, where these two sat squeezed against
          opposite edges of a 390px screen. Side by side from md up, as before. */}
      <div className="mx-auto flex max-w-[1180px] flex-col items-center gap-2 text-center md:flex-row md:flex-wrap md:justify-between md:gap-6 md:text-left">
        <div className="font-heading text-[21px] text-parchment">{t.brand}</div>
        <div className="text-[13px] tracking-[0.04em] text-subdued">
          {t.tagline}
        </div>
      </div>

      {/* Follow along, on every page. */}
      <div className="mx-auto mt-10 max-w-[1180px] border-t border-charcoal pt-10 text-center">
        <div className="mb-6 text-[12px] font-semibold uppercase tracking-[0.26em] text-rose-dark">
          {t.follow}
        </div>
        <SocialLinks />
      </div>

      <div className="mx-auto mt-10 flex max-w-[1180px] flex-wrap items-center justify-center gap-x-7 gap-y-2 border-t border-charcoal pt-6 text-center text-[12px] tracking-[0.04em] text-subdued">
        {/* The Terms, with the note beside it on a French page. Her
            instruction of 5 December 2026 asked for the note "next to it", so
            the two share one flex item: the row wraps, and a note that wrapped
            away from its link would read as a remark about whatever it landed
            beside. Dimmer than the link and not hoverable, so it is plainly
            not a second destination. content/i18n.ts says why the French label
            is in English. */}
        <span className="inline-flex flex-wrap items-baseline justify-center gap-x-2">
          <Link href={t.termsPath} className={link}>
            {t.terms}
          </Link>
          {t.termsNote && (
            <span className="text-subdued/70">{t.termsNote}</span>
          )}
        </span>
        <Link href={t.privacyPath} className={link}>
          {t.privacy}
        </Link>
        <a href={MANAGE_URL} className={link}>
          {t.manage}
        </a>
        {/* THE EU WITHDRAWAL LINK IS OFF, her instruction of 5 December 2026:
            the app refuses sign-ups from the European Union after the "where
            you live" step, so the footer of every page was offering a
            fourteen-day withdrawal right to people who cannot subscribe.

            Hidden, not removed. The label, the path and both pages are intact;
            /withdraw and /fr/withdraw still answer and still carry the working
            form. content/availability.ts holds the switch, and the warning to
            read before changing it: the live Terms, section 14, name this link
            as "the link at the bottom of every page of truermeasure.com". */}
        {SHOW_EU_WITHDRAWAL && (
          <Link href={t.withdrawPath} className={link}>
            {t.withdraw}
          </Link>
        )}
        {/* HOW TO REACH A PERSON, her instruction of 5 December 2026: "Add a
            contact email, support@truermeasure.com, to the footer of every
            marketing page, English and French, unless it's already there." It
            was not. It appeared on two pages only, inside the "Join the list"
            mailto in the plan section, and nowhere at all on /learn,
            /inner-circle or any legal page.

            THE LINK TEXT IS THE ADDRESS, in both languages. A label would have
            to be written twice and translated once, and "Contact us" tells a
            reader less than the address does: this way they can see where it
            goes before they click, and copy it without opening a mail client.

            One definition, imported rather than retyped: the same constant the
            Québec and EU line uses for its mailto. An address written twice is
            an address that will be changed once. */}
        <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>
          {SUPPORT_EMAIL}
        </a>
        <span>
          © {new Date().getFullYear()} {t.rights}
        </span>
      </div>
    </footer>
  );
}
