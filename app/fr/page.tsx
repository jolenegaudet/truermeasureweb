import type { Metadata } from "next";
import { WaitlistButton } from "@/components/waitlist-button";
import { PlanCards } from "@/components/plan-cards";
import { APP_PRICES } from "@/content/app-prices";
import { alternatesFor, tiers } from "@/content/i18n";

const DESCRIPTION =
  "Un portrait vivant de l’apprentissage, des forces et du cheminement de votre enfant, qui réunit ce qui vient de l’école et d’ailleurs.";

export const metadata: Metadata = {
  /* `absolute` so the root layout's "%s | Truer Measure(TM)" template is not
     applied on top of a title that already ends in the name. Without it this
     tab read "A Truer Measure(TM) | Truer Measure(TM)". The English home page
     never had the fault because it uses the layout's default title rather than
     setting its own; app/hidden-report-card/page.tsx records the same trap. */
  title: { absolute: "A Truer Measure™" },
  description: DESCRIPTION,
  alternates: alternatesFor("/", "fr"),
  // Without this the page inherits the English Open Graph block from the root
  // layout, so sharing the French page previews in English.
  openGraph: {
    // A page-level openGraph replaces the root block rather than merging into
    // it, so siteName and type have to be restated here. The preview image
    // comes from app/fr/opengraph-image.png, its own copy of the file, because
    // a page that sets openGraph stops inheriting the root segment’s image and
    // would otherwise share with no picture at all.
    siteName: "Truer Measure",
    type: "website",
    locale: "fr_CA",
    url: "/fr",
    title: "A Truer Measure",
    description: DESCRIPTION,
  },
  twitter: { description: DESCRIPTION },
};

const roomAccess = [
  "Rencontre en direct avec Jolene, chaque semaine",
  "Experts invités",
  "La communauté entre les rencontres",
  "Questions et réponses en groupe",
];

const circleAccess = [
  "Accès direct à Jolene",
  "Un petit cercle, sur demande",
  "Votre mot à dire sur la suite de Truer Measure",
];

/**
 * The French home page. Same order and same structure as app/page.tsx, which is
 * deliberate: a parent who switches language should land on the same page, not
 * a different one.
 *
 * NAMING, following Jolene’s ruling of 1 October 2026 (one brand, two
 * languages). The three offers keep their English names, because they are the
 * products: A Truer Measure, Premium Parents, Inner Circle. The tier words
 * are translated, because they describe rather than name, and the section
 * heading translates them anyway. The headline uses "une juste mesure", the
 * phrase behind justemesure.ca, because "Voici A Truer Measure" reads like a
 * translation accident.
 *
 * Prices and offer terms come from content/app-plans.ts, the same file the
 * English page reads, so the two languages cannot quote different numbers.
 *
 * 28 OCTOBER 2026, her second brief: the app offer is one product with two
 * plans here too, Ecole and Ecole et vie, and /fr now has the same four
 * sections as the English page. Parents Premium and Cercle prive are
 * untouched: same cards, same GoHighLevel forms, same French, same tags.
 *
 * The French plan copy is a DRAFT for her review (content/app-plans.ts, the
 * fr block), not an approved translation.
 */

export default function FrenchHomePage() {
  return (
    <div lang="fr">
      {/* 1. Hero */}
      <section className="mx-auto max-w-[920px] px-6 pb-[60px] pt-16 text-center md:px-10 md:pb-[72px] md:pt-24">
        <p
          className="mx-auto mb-6 max-w-[620px] text-smoke"
          style={{ fontSize: "clamp(18px,2.3vw,23px)", lineHeight: 1.45 }}
        >
          Un bulletin n&rsquo;a jamais été conçu pour tout dire.
        </p>
        {/* Jolene’s wording, 1 October 2026. Six words where the English
            headline has four, so it is set smaller: at the English clamp the
            French sentence fills a phone screen on its own. */}
        <h1
          className="font-heading mx-auto mb-8 max-w-[880px] text-bark"
          style={{
            fontSize: "clamp(40px,6.6vw,82px)",
            fontWeight: 500,
            lineHeight: 1.0,
            letterSpacing: "-0.01em",
          }}
        >
          Voici une plus juste mesure de votre enfant.
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-[18px]">
          <a
            href="#tiers"
            className="inline-block rounded-[2px] bg-bark px-[34px] py-[17px] text-[14px] font-semibold uppercase tracking-[0.12em] text-parchment no-underline"
          >
            COMMENCEZ
          </a>
        </div>
      </section>

      {/* 2. Tiers */}
      <section
        id="tiers"
        className="bg-parchment px-6 pb-16 pt-16 md:px-10 md:pb-[100px] md:pt-[110px]"
      >
        <div className="mx-auto max-w-[1180px]">
          <PlanCards locale="fr" prices={APP_PRICES} />
        </div>
      </section>

      {/* 3. Communauté et Proximité.
          Parents Premium and Cercle privé, exactly as they were: the same
          cards, the same GoHighLevel forms, the same tags, the same French.
          Only the row width changed, from three columns to two, because the
          app offer that used to sit beside them is now its own section above. */}
      <section className="bg-linen px-6 pb-16 pt-16 md:px-10 md:pb-[100px] md:pt-[104px]">
        <div className="mx-auto max-w-[860px]">
          <div className="mx-auto mb-12 max-w-[560px] text-center md:mb-14">
            <h2
              className="font-heading mb-[18px] font-medium text-bark"
              style={{ fontSize: "clamp(28px,5vw,52px)", lineHeight: 1.08 }}
            >
              Poursuivez avec la communauté.
            </h2>
            <p className="text-smoke" style={{ fontSize: 17, lineHeight: 1.7 }}>
              Grandissez avec la proximité.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 md:gap-8">
            {/* Tier 2: Parents Premium */}
            <div className="flex flex-col items-center rounded-[2px] border border-border bg-ghost px-6 pb-[46px] pt-[50px] text-center md:px-9">
              <div className="mb-4 text-[11.5px] font-semibold uppercase tracking-[0.26em] text-rose">
                Communauté
              </div>
              <div
                className="font-heading mb-[18px] font-medium text-bark"
                style={{ fontSize: 34, lineHeight: 1.06 }}
              >
                {tiers.fr.two[0]}
                <br />
                {tiers.fr.two[1]}
              </div>
              <p className="font-heading mb-7 text-[19px] text-dusk">
                Parents Premium, leaders de l&rsquo;apprentissage
              </p>
              <div
                className="mb-9 flex flex-col gap-[10px] text-smoke"
                style={{ fontSize: 14 }}
              >
                {roomAccess.map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
              <div className="flex-1" />
              <WaitlistButton
                locale="fr"
                tag="waitlist-elite-learning-leaders"
                label={"Rejoignez la liste d’attente"}
                modalEyebrow={tiers.fr.twoFlat}
                modalTitle={"Inscrivez-vous à la liste d’attente."}
                submitLabel={"Inscrivez-vous"}
                variant="outline-rose-dark"
              />
            </div>

            {/* Tier 3 — Inner Circle */}
            <div className="flex flex-col items-center rounded-[2px] border border-warm bg-blush px-6 pb-[46px] pt-[50px] text-center md:px-9">
              <div className="mb-4 text-[11.5px] font-semibold uppercase tracking-[0.26em] text-rose">
                Proximité
              </div>
              <div
                className="font-heading mb-[18px] font-medium text-bark"
                style={{ fontSize: 34, lineHeight: 1.06 }}
              >
                {tiers.fr.three[0]}
                <br />
                {tiers.fr.three[1]}
              </div>
              <p className="font-heading mb-7 text-[19px] text-dusk">
                Aidez-nous à façonner la suite
              </p>
              <div
                className="mb-9 flex flex-col gap-[10px] text-smoke"
                style={{ fontSize: 14 }}
              >
                {circleAccess.map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
              <div className="flex-1" />
              <WaitlistButton
                locale="fr"
                tag="applied-inner-circle"
                label={"Faites une demande"}
                modalEyebrow="Aidez-nous à façonner la suite"
                modalTitle={`Faites votre demande pour le ${tiers.fr.threeFlat}.`}
                submitLabel={"Envoyez la demande"}
                variant="outline-rose"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. La note de la fondatrice, en dernier.
          Her brief of 2 November 2026: the founder's note becomes the last
          content section, immediately before the footer, after the offers
          and their supporting explanations. Not one word of it changed;
          only where it sits. The English home page makes the same move. */}
      <section className="bg-linen px-6 py-16 md:px-10 md:py-[104px]">
        <div className="mx-auto grid max-w-[1080px] items-center gap-10 md:gap-16 md:grid-cols-[0.85fr_1.15fr]">
          <div className="flex justify-center">
            {/* THE FOUNDER'S PHOTO, resized 5 December 2026. Her instruction:
                "Compress /founder.png (about 4.5 MB, 3375 by 3375 pixels),
                which is shown at about 280 pixels wide. Create a web-sized
                version (about 600 pixels wide, modern format such as WebP or
                AVIF, with a fallback), keep the same look, and update the page
                markup to use it with correct width and height. Keep the
                original file out of the page."

                It was a 3375x3375 PNG, 4.4 MB, drawn at min(280px, 70vw).
                Every visitor downloaded roughly a hundred and forty times the
                pixels they were shown, and it was the largest thing on the
                site by a wide margin.

                NOT next/image. The site is a static export with
                images.unoptimized set, so that component was emitting a plain
                <img> and resizing nothing; it cannot express the <picture>
                element this needs. Dropping it here costs no behaviour and
                buys the format fallback.

                width and height are the real pixels of the file the browser
                loads, which is what she asked for and what reserves the right
                box before it arrives. The style below still draws it at
                min(280px, 70vw), so 600 is a little over 2x at the size it is
                actually seen.

                Not lazy, deliberately: on a phone this section is short enough
                to be near the fold, and a face that fades in late reads as a
                broken page. */}
            <picture>
              <source srcSet="/founder-600.avif" type="image/avif" />
              <source srcSet="/founder-600.webp" type="image/webp" />
              <img
                src="/founder-600.jpg"
                alt="Jolene, fondatrice de Truer Measure"
                width={600}
                height={600}
                decoding="async"
                className="block rounded-full object-cover object-top"
                style={{ width: "min(280px, 70vw)", aspectRatio: "1/1" }}
              />
            </picture>
          </div>
          <div>
            <div className="mb-[26px] text-center text-[12.5px] font-semibold uppercase tracking-[0.26em] text-rose md:text-left">
              Un mot de la fondatrice
            </div>
            <p
              className="font-heading mb-7 text-bark"
              style={{
                fontSize: "clamp(24px,3vw,34px)",
                lineHeight: 1.4,
              }}
            >
              Pendant près de <em>25 ans</em>, j&rsquo;ai participé à la
              rédaction des bulletins que les familles rapportent à la maison :
              d&rsquo;abord comme enseignante, qui les écrivait, puis comme
              directrice, qui les signait.
            </p>
            <p
              className="mb-[22px] text-smoke"
              style={{ fontSize: 17, lineHeight: 1.75 }}
            >
              J&rsquo;ai assisté à des centaines de rencontres
              parents-enseignants, à regarder des familles chercher leur enfant
              dans un paragraphe de commentaires soigneusement choisis. Et
              chaque fois, je voyais la même chose : les qualités et les
              habiletés qui comptaient le plus, la conviction discrète
              qu&rsquo;un enfant est capable de plus que la case où on vient de
              le placer, ne se trouvaient nulle part dans ces pages.
            </p>
            <p className="text-smoke" style={{ fontSize: 17, lineHeight: 1.75 }}>
              C&rsquo;est pourquoi j&rsquo;ai créé {tiers.fr.oneFlat}&nbsp;: un portrait
              vivant de l&rsquo;éducation de votre enfant, à l&rsquo;école et{" "}
              <em className="italic text-bark">au-delà</em>.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
