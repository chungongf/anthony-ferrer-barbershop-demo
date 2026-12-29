import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageIntro } from "@/components/PageIntro";
import { SiteImage } from "@/components/SiteImage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Anthony Ferrer Barber shop",
  description:
    "About Anthony Ferrer Barber shop in Clermont, FL at 2920 Citrus Tower Blvd. Barber details to be confirmed with the owner.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="Clermont, FL"
        title="About the shop"
        body="Anthony Ferrer Barber shop is listed at 2920 Citrus Tower Blvd Unit b in Clermont, Florida. This page uses only public location details and leaves personal biography for the owner to confirm."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 sm:px-6 lg:grid-cols-2 lg:items-center">
        <SiteImage
          src="/images/about.webp"
          alt="Illustrative barber workstation with cape, tools, and mirror"
          className="aspect-[4/3] w-full rounded-sm object-cover"
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
            Barber Details — To Be Confirmed with Owner
          </p>
          <h2 className="mt-2 font-display text-3xl text-cream">
            About the Barber
          </h2>
          <p className="mt-4 text-sm leading-7 text-cream/75">
            This demonstration does not include a biography, years of
            experience, awards, licenses, or training history. Those details
            should come from the owner before any public site is published.
          </p>
          <p className="mt-4 text-sm leading-7 text-cream/75">
            For a visit, call{" "}
            <a href={SITE.phoneTel} className="font-semibold text-brass">
              {SITE.phoneDisplay}
            </a>{" "}
            or use the Booksy booking page.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="rounded-sm border border-brass/20 bg-charcoal p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
            The Clermont location
          </p>
          <h2 className="mt-2 font-display text-3xl text-cream">
            Near Citrus Tower Blvd
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-cream/75">
            The shop address is {SITE.addressFull}. Use the directions link on
            the contact page for the current route. Hours, services, and
            chair-side details remain placeholders until the owner confirms
            them.
          </p>
          <a
            href={SITE.mapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-brass hover:text-cream"
          >
            Open Google Maps directions
          </a>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
