import { DEMO_URL, appPlansFor } from "@/content/app-plans";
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
 * ── THE FRAMES ARE EMPTY, AND THAT IS THE DELIVERABLE ─────────────────────
 *
 * No screenshot could be captured. Capturing one means driving the live demo in
 * a real browser, and no Chrome extension is connected to this session: the
 * browser list came back empty, so there was no browser to drive. Fetching the
 * page instead gives nothing, because demo.truermeasure.com is a JavaScript
 * application whose HTML is a loading message and fourteen script tags.
 *
 * So each frame is a marked placeholder, which is what she asked for in that
 * case, and the four captions are the brief: they say which screen belongs in
 * each frame. Drop the image in, delete the placeholder, keep the caption.
 *
 * NO INVENTED DATA, her instruction and the reason the frames are empty rather
 * than filled with a mock-up. A plausible-looking report card with a made-up
 * child's name and made-up teacher comments is the most convincing thing on
 * this page and the only thing on it that would not be true. An empty frame
 * saying "Screenshot coming" is honest at a glance; a fake one is not honest at
 * any glance.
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
 * The sample report is one wide frame. The three screens are a swipeable strip
 * below md and a three-column grid from md up. The strip is the part that keeps
 * the phone view short: three frames side by side on a 390px screen would be
 * 106px wide, which is too small to read a screenshot in, and three stacked
 * frames would add most of a screen's height. A strip costs one frame's height
 * and scrolls.
 */
export function DemoPreview({ locale = "en" }: { locale?: Locale }) {
  const t = appPlansFor(locale);
  const [report, ...screens] = t.demo.shots;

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
        placeholder={t.demo.placeholder}
        className="aspect-[16/10]"
      />

      {/* Swipeable below md, three columns from md up. `-mx-6 px-6` lets the
          strip bleed to the screen edges on a phone so a partly visible third
          frame signals that it scrolls, while the first frame still lines up
          with the text above it. */}
      <div className="mt-5 -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
        {screens.map((caption) => (
          <Frame
            key={caption}
            caption={caption}
            placeholder={t.demo.placeholder}
            className="aspect-[3/4] w-[62vw] shrink-0 snap-start sm:w-[42vw] md:w-auto"
          />
        ))}
      </div>

      {/* Her sentence naming what the demo shows and the app does not give at
          launch. It had been rendered nowhere since the plan buttons stopped
          going to the demo; linking the demo again is precisely the situation
          it was written for. */}
      <p
        className="mx-auto mt-7 max-w-[620px] text-center text-smoke"
        style={{ fontSize: 12.5, lineHeight: 1.55 }}
      >
        {t.demoOnly}
      </p>

      <div className="mt-7 text-center">
        <a
          href={DEMO_URL}
          target="_blank"
          rel="noopener"
          className="inline-block rounded-[2px] border border-rose bg-transparent px-6 py-[13px] text-[12px] font-bold uppercase tracking-[0.13em] text-bark no-underline"
        >
          {t.demo.button}
        </a>
      </div>
    </section>
  );
}

/**
 * One frame: a marked placeholder now, a screenshot later.
 *
 * The caption is outside the frame on purpose, so dropping an <img> in place of
 * the placeholder leaves the caption untouched. Styles are the site's own:
 * border-border, the linen fill, text-faint for the marker.
 */
function Frame({
  caption,
  placeholder,
  className = "",
}: {
  caption: string;
  placeholder: string;
  className?: string;
}) {
  return (
    <figure className={`m-0 ${className.includes("w-") ? "" : "w-full"}`}>
      <div
        className={`flex items-center justify-center rounded-[2px] border border-dashed border-border bg-linen ${className}`}
      >
        <span className="px-3 text-center text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint">
          {placeholder}
        </span>
      </div>
      <figcaption
        className="mt-[10px] text-center text-smoke"
        style={{ fontSize: 12.5, lineHeight: 1.5 }}
      >
        {caption}
      </figcaption>
    </figure>
  );
}
