import { appPlansFor } from "@/content/app-plans";
import type { Locale } from "@/content/i18n";

/**
 * "What you'll see": the demo, previewed before a parent clicks into it.
 *
 * Her instruction, 5 December 2026: "Add a short 'What you'll see' section with
 * a sample report and a few screenshots from the demo. If you can't capture
 * real screenshots from the demo, add clearly marked placeholder boxes that say
 * 'Screenshot coming' and tell me exactly which screenshots I need to provide.
 * Don't invent fake parent data. Keep the phone view short."
 *
 * ── THE SCREENSHOTS ARE HERS, FROM THE DEMO ──────────────────────────────
 *
 * She sent four on 5 December 2026, in the order the frames were already in,
 * and they replaced the placeholders that stood here while no browser was
 * connected to capture any. They are real screens of the live demo, with the
 * demo's own fictional child in them. Nothing on this page was drawn, mocked
 * up or written to look like a parent's record: her instruction was "Don't
 * invent fake parent data", and the way to honour it is that every pixel here
 * came out of the product.
 *
 * FRAMES 3 AND 4 WERE RESHOT ON 6 DECEMBER 2026, and the reason is the thing
 * to keep in mind before changing anything here. Seven demo-facing commits
 * landed on the app's `launch` branch between 11:58 and 12:29 on 5 December,
 * roughly ninety minutes after she captured the first set, and two of them
 * changed what was on these two screens:
 *
 *   dfb23c4  a seeded moment's AI-suggested area is labelled "· you", not "· AI"
 *   3fd09ff  Reflect together asks the demo's own questions: "What did you
 *            enjoy?" and "What felt hard?", not the account wording
 *
 * So the page showed a demo that no longer existed, from the afternoon of
 * 5 December until this commit, and nobody saw it because the frames were a
 * 62vw strip on a phone where the type was too small to read. Stacking them
 * (the same day) is what surfaced it.
 *
 * NOTHING CONNECTS THESE FILES TO THE DEMO. They are a photograph of software
 * that is still being changed, and they go stale silently. She has decided
 * against a checksum alarm for now, 6 December 2026, so the standing answer is
 * manual: when the demo changes, look at these four again. Frames 1 and 2 were
 * checked against the same seven commits and nothing in them moved.
 *
 * ── AVIF AND PNG, AND NO WEBP ON PURPOSE ─────────────────────────────────
 *
 * These are flat interface screens full of text, which is the one case where
 * the usual advice is wrong. Measured on the wide one before choosing:
 *
 *     avif    59.7 KB   mean channel drift 0.40
 *     png     85.9 KB   drift 0.13     <- palette PNG, the fallback
 *     webp   111.4 KB   drift 1.86
 *     jpeg   164.0 KB   drift 0.51
 *
 * WebP is both the largest of the three sane options and the least faithful:
 * its chroma handling smears small text in a way the drift figure shows and
 * the eye confirms at the type sizes in these shots. So the fallback is a
 * palette PNG, which is smaller than the WebP would have been and nearly
 * lossless, and AVIF carries the browsers that have it.
 *
 * All four together: 456.2 KB of source became 98.6 KB of AVIF, or 133.9 KB
 * for a browser old enough to need the PNG.
 *
 * THE EXACT SETTINGS, written down on 6 December 2026 so the next reshoot does
 * not have to find them again:
 *
 *     sharp(src).png({ palette: true, quality: 90, compressionLevel: 9 })
 *     sharp(src).avif({ quality: 55, effort: 6 })
 *
 * They were recovered rather than remembered: re-encoding her four originals
 * with these reproduced all eight committed files byte for byte, sha256 for
 * sha256. Note that `effort: 6` has to be written out, because it is not
 * sharp's own default for AVIF and leaving it off gives a different file.
 *
 * The reshot pair lands where the first pair did, which is the check that the
 * recipe really is the same one: 3-moment 20.7 KB PNG at drift 0.17 and
 * 16.4 KB AVIF at drift 0.82, 4-reflect-together 10.8 KB at 0.10 and 8.5 KB
 * at 0.57.
 *
 * ── WHICH SCREENS, AND WHY THESE FOUR ────────────────────────────────────
 *
 * Read off the demo's own source in prototype/.worktrees/launch/js, not
 * guessed, and then narrowed to what the app gives a paying customer at launch.
 * The demo also has screens for a yearly report, a resume, a page for the child
 * and growth since last year; all four are in the app's DEFERRED list, hidden
 * from a signed-in account, so none of them is captioned here. Her own sentence
 * naming them sits under the section instead, which is what it is for.
 *
 * ── THE PHONE VIEW ───────────────────────────────────────────────────────
 *
 * The sample report is one wide frame. The three screens stack one per row at
 * full width under 640px, run as a swipeable strip from 640 to 768, and sit in
 * a three-column grid from 768 up.
 *
 * It was the strip all the way down to 390px until 5 December 2026, to keep the
 * phone view short, which was her instruction when the section was built. Her
 * instruction that day replaces it: "show the demo screenshots one per row at
 * full width on phone screens (under about 640px). Keep the laptop layout as it
 * is." Stacking costs about two screens of scrolling and buys a screenshot a
 * parent can actually read on a phone. See the block at the strip itself.
 */
/**
 * The three narrow screens, in the order their captions appear in
 * content/app-plans.ts. The pairing is positional, which is how she sent them:
 * "in the same order as your four placeholders". The wide one is named at its
 * own call site below.
 */
const SCREEN_FILES = ["2-add-report-card", "3-moment", "4-reflect-together"];

export function DemoPreview({ locale = "en" }: { locale?: Locale }) {
  const t = appPlansFor(locale);
  const [report, ...screens] = t.demo.shots;
  const [reportAlt, ...screenAlts] = t.demo.alts;

  return (
    <section className="mx-auto max-w-[920px] px-6 py-14 md:px-10 md:py-[72px]">
      <h2
        className="font-heading mb-7 text-center font-medium text-bark"
        style={{ fontSize: "clamp(26px,3.4vw,36px)", lineHeight: 1.15 }}
      >
        {t.demo.seeHeading}
      </h2>

      {/* The sample report, the one frame that gets full width: it is the thing
          the free plan is for, and the only one of the four a parent meets on
          day one. */}
      <Frame
        caption={report}
        alt={reportAlt}
        base="/demo/1-report-reading"
        width={1700}
        height={1062}
        className="aspect-[16/10]"
      />

      {/* THREE LAYOUTS, and the phone one changed on 5 December 2026.
          Her instruction: "show the demo screenshots one per row at full width
          on phone screens (under about 640px). Keep the laptop layout as it
          is."

            under 640px   stacked, one per row, full width
            640 to 768    the swipeable strip, unchanged
            768 and up    three columns, unchanged

          640px is Tailwind's own `sm`, which is the breakpoint she described,
          so the phone rules are the base and everything that was here moves up
          behind `sm:`. Nothing above 640px is touched.

          WHY THE STRIP WAS THERE AT ALL, so this is a decision and not a
          regression: three frames side by side on a 390px screen are 106px
          wide, too small to read a screenshot in, and the strip kept the phone
          view short, which was her instruction that day. Stacked, these three
          add roughly two screens of scrolling. She has now asked for the
          trade the other way: legible over short, on the page where a parent
          is deciding. At full width a 526x701 screenshot is readable on a
          phone, which it never was in the strip.

          `sm:-mx-6 sm:px-6` lets the strip bleed to the screen edges from 640
          up so a partly visible third frame signals that it scrolls, while the
          first frame still lines up with the text above it. */}
      <div className="mt-5 flex flex-col gap-5 sm:-mx-6 sm:flex-row sm:snap-x sm:snap-mandatory sm:gap-4 sm:overflow-x-auto sm:px-6 sm:pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
        {screens.map((caption, i) => (
          <Frame
            key={caption}
            caption={caption}
            alt={screenAlts[i]}
            base={`/demo/${SCREEN_FILES[i]}`}
            width={526}
            height={701}
            className="aspect-[3/4] w-full sm:w-[42vw] sm:shrink-0 sm:snap-start md:w-auto"
          />
        ))}
      </div>

      {/* WHO IS IN THE PICTURES, her sentence of 5 December 2026, directly
          under the frames because that is what it is about. The screens show
          the demo's fictional child: image one carries the demo's own note
          saying so, in a sidebar, at a size nobody reads, and the moment about
          the park carries nothing at all.

          Set a shade darker than the feature note below it. Between the two,
          this is the one a parent needs in order to read the pictures
          correctly, and it costs one line. */}
      <p
        className="mx-auto mt-6 max-w-[620px] text-center text-dusk"
        style={{ fontSize: 12.5, lineHeight: 1.55 }}
      >
        {t.demo.fiction}
      </p>

      {/* THE BUTTON AND THE DEMO-ONLY SENTENCE CAME OFF, 8 December 2026.
          Her instruction: "No public demo. Remove every 'See a demo' / 'Voir
          la démo' button and link to demo.truermeasure.com, plus any sentence
          that invites parents to the demo (for example 'La démo montre
          aussi…'). Keep the still screenshots with their 'fictional child and
          family' caption."

          So what is left here is exactly that: the four pictures, their
          captions, and the line above saying the child and the family are
          not real. The section still shows what the product looks like; it no
          longer offers a way in.

          `demoOnly` was the sentence naming the four things the demo shows and
          the app withholds. It existed to stop a parent coming back from the
          demo expecting a yearly report, and with nobody sent to the demo it
          is an advertisement for one. Both strings are kept, retired, in
          content/app-plans.ts.

          THE DEMO ITSELF IS UNTOUCHED and still answers: her instruction says
          she shares it directly when she chooses. Nothing here takes it down,
          and nothing here should be read as a reason to. */}
    </section>
  );
}

/**
 * One frame: the screenshot, with its caption under it.
 *
 * `alt` WAS EMPTY until 5 December 2026, which is a defensible value inside a
 * figure that has a caption: the caption describes the image to everybody, and
 * an alt repeating it makes a screen reader say the same sentence twice. Her
 * instruction that day asks for alt text anyway, so the two now say different
 * things: the caption says what the screen is for, the alt says what is on it.
 * content/app-plans.ts carries both, per language, and explains the split.
 *
 * width and height are the file's real pixels, so the browser reserves the
 * right box before the bytes arrive and the section does not jump as it loads.
 * The CSS aspect class and the intrinsic ratio agree: 1700x1062 is 16:10 and
 * 526x701 is 3:4, both exactly.
 *
 * Lazy, because this section is below the plans on a long page and nobody has
 * scrolled to it when the page first paints.
 */
function Frame({
  caption,
  alt,
  base,
  width,
  height,
  className = "",
}: {
  caption: string;
  alt: string;
  base: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <figure className={`m-0 ${className.includes("w-") ? "" : "w-full"}`}>
      <picture>
        <source srcSet={`${base}.avif`} type="image/avif" />
        <img
          src={`${base}.png`}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className={`block h-auto w-full rounded-[2px] border border-border object-cover object-top ${className}`}
        />
      </picture>
      <figcaption
        className="mt-[10px] text-center text-smoke"
        style={{ fontSize: 12.5, lineHeight: 1.5 }}
      >
        {caption}
      </figcaption>
    </figure>
  );
}
