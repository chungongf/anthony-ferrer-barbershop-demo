import type { Metadata } from "next";
import { AddressCard } from "@/components/AddressCard";
import { BookButton } from "@/components/BookButton";
import { CallButton } from "@/components/CallButton";
import { ContactForm } from "@/components/ContactForm";
import { HoursCard } from "@/components/HoursCard";
import { PageIntro } from "@/components/PageIntro";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book & Contact | Anthony Ferrer Barber shop",
  description:
    "Book Anthony Ferrer Barber shop on Booksy, call (352) 227-3597, or get directions to 2920 Citrus Tower Blvd Unit b, Clermont, FL 34711.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Book & Contact"
        title="Plan your visit"
        body="Book on the existing Booksy page, call the shop, or send a demonstration message. Real visitors should call or book — this form does not deliver mail."
      />

      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <div className="rounded-sm border border-brass/25 bg-charcoal p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
            Appointments
          </p>
          <h2 className="mt-2 font-display text-3xl text-cream">
            Book on Booksy
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-cream/75">
            All appointment buttons open the shop&apos;s existing Booksy page in
            a new tab.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <BookButton className="sm:min-w-56" />
            <CallButton />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-8 sm:px-6 lg:grid-cols-2">
        <AddressCard />
        <HoursCard />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <div className="overflow-hidden rounded-sm border border-brass/20">
          <iframe
            title="Map of 2920 Citrus Tower Blvd Unit b, Clermont, FL 34711"
            src={SITE.mapsEmbed}
            className="h-72 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <a
          href={SITE.mapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brass hover:text-cream"
        >
          Get directions on Google Maps
        </a>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <ContactForm />
      </section>
    </>
  );
}
