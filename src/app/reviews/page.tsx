import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageIntro } from "@/components/PageIntro";
import { RatingBadge } from "@/components/RatingBadge";
import { REVIEW_THEMES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews | Anthony Ferrer Barber shop",
  description:
    "Google shows 4.8 stars from 172 reviews for Anthony Ferrer Barber shop in Clermont, FL. Placeholder review themes for this demonstration.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Public reputation"
        title="Reviews"
        body="Google shows a 4.8 star rating from 172 reviews. The cards below are placeholder themes, not copied reviews."
      />

      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <RatingBadge />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
          Review Highlights — Placeholder Themes to Replace with Real Public
          Review Excerpts (with owner permission)
        </p>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {REVIEW_THEMES.map((theme) => (
            <li
              key={theme.title}
              className="rounded-sm border border-brass/15 bg-charcoal p-5 sm:p-6"
            >
              <h2 className="font-display text-2xl text-cream">{theme.title}</h2>
              <p className="mt-3 text-sm leading-7 text-cream/70">{theme.body}</p>
            </li>
          ))}
        </ul>
        <a
          href={SITE.googleReviews}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-11 items-center rounded-sm border border-brass/50 px-5 text-sm font-semibold text-cream hover:bg-cream/5"
        >
          Read Google reviews
        </a>
      </section>

      <CtaBand />
    </>
  );
}
