import type { Metadata } from "next";
import { BookButton } from "@/components/BookButton";
import { CtaBand } from "@/components/CtaBand";
import { PageIntro } from "@/components/PageIntro";
import { SiteImage } from "@/components/SiteImage";
import { SERVICES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services | Anthony Ferrer Barber shop",
  description:
    "Sample service list for haircuts, fades, beard trims, lineups, kids cuts, and hot towel shaves in Clermont, FL. Pricing to be confirmed.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Sample Service List — To Be Confirmed with Owner"
        title="Cuts, fades, beard work, and lineups"
        body="This sample list is for demonstration only. Confirm the live menu with the owner. Pricing to be confirmed — see current prices on Booksy."
      />

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <ul className="grid gap-5 md:grid-cols-2">
          {SERVICES.map((service) => (
            <li
              key={service.slug}
              className="overflow-hidden rounded-sm border border-brass/15 bg-charcoal"
            >
              <SiteImage
                src={service.image}
                alt={service.alt}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-5 sm:p-6">
                <h2 className="font-display text-2xl text-cream">
                  {service.name}
                </h2>
                <p className="mt-2 text-sm leading-7 text-cream/75">
                  {service.summary}
                </p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-brass">
                  Pricing to be confirmed
                </p>
                <p className="mt-1 text-sm text-cream/65">
                  See current prices on Booksy
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <BookButton />
        </div>
      </section>

      <CtaBand
        title="Book the service you want"
        body="Use the Booksy page for current offerings. This demonstration does not list live prices."
      />
    </>
  );
}
