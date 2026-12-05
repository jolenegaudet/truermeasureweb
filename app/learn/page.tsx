import type { Metadata } from "next";
import { alternatesFor } from "@/content/i18n";
import Link from "next/link";
import LearnContent from "@/content/learn.mdx";
import { WaitlistButton } from "@/components/waitlist-button";

export const metadata: Metadata = {
  title: "Premium Parents",
  alternates: alternatesFor("/learn"),
};

export default function LearnPage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-[920px] px-6 pb-[60px] pt-16 text-center md:px-10 md:pb-[72px] md:pt-24">
        <div className="mb-[30px] text-[13px] font-semibold uppercase tracking-[0.26em] text-rose">
          Community
        </div>
        <h1
          className="font-heading mb-8 font-medium text-bark"
          style={{ fontSize: "clamp(44px,7vw,88px)", lineHeight: 1.0, letterSpacing: "-0.01em" }}
        >
          Premium Parents
        </h1>
        <p
          className="font-heading mx-auto italic text-dusk"
          style={{ fontSize: "clamp(20px,2.8vw,28px)", lineHeight: 1.45, maxWidth: 600 }}
        >
          Premium Parents as Learning Leaders
        </p>

        {/* Her brief of 2 November 2026: on this destination the waitlist is
            the action, so it comes before the explanation rather than after
            it. The same button, the same tag and the same form as the one at
            the foot of the page, which stays where it is: a parent who reads
            the whole page still ends on it. */}
        <div className="mt-10 flex justify-center">
          <WaitlistButton
            tag="waitlist-elite-learning-leaders"
            label="Join the Waitlist"
            modalEyebrow="Premium Parents"
            modalTitle="Join the Premium Parents waitlist."
            submitLabel="Join the waitlist"
            variant="bark"
          />
        </div>
      </section>

      {/* Separator */}
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <div style={{ height: 1, background: "linear-gradient(90deg,transparent,#e3cfc8 40%,#e3cfc8 60%,transparent)" }} />
      </div>

      {/* Content */}
      <section className="mx-auto max-w-[720px] px-6 py-16 md:px-10 md:py-[96px]">
        <LearnContent />

        <div className="mt-16 border-t border-border pt-10">
          <WaitlistButton
            tag="waitlist-elite-learning-leaders"
            label="Join the Waitlist"
            modalEyebrow="Premium Parents"
            modalTitle="Join the Premium Parents waitlist."
            submitLabel="Join the waitlist"
            variant="bark"
          />
          <Link
            href="/"
            className="ml-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-rose hover:text-bark transition-colors"
          >
            ← Back
          </Link>
        </div>
      </section>
    </>
  );
}
