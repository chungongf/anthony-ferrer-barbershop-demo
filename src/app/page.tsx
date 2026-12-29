import Link from "next/link";
import { AddressCard } from "@/components/AddressCard";
import { BookButton } from "@/components/BookButton";
import { CallButton } from "@/components/CallButton";
import { CtaBand } from "@/components/CtaBand";
import { HoursCard } from "@/components/HoursCard";
import { RatingBadge } from "@/components/RatingBadge";
import { SiteImage } from "@/components/SiteImage";
import { GALLERY_ITEMS, SERVICES, SITE } from "@/lib/site";

export default function HomePage() {
  const previewServices = SERVICES.slice(0, 3);
  const galleryTeaser = GALLERY_ITEMS.slice(0, 4);

  return (
    <>
      <section className="relative isolate min-h-[78vh] overflow-hidden">
        <SiteImage
          src="/images/hero.webp"
          alt="Illustrative classic barbershop interior with leather chairs and brass mirrors"
          className="absolute inset-0 h-full w-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/35" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 pb-28 pt-24 sm:px-6 sm:pb-16 md:pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
            {SITE.addressLine} · {SITE.city}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-cream sm:text-6xl">
            Classic Cuts & Clean Fades in Clermont, FL
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-cream/85 sm:text-lg">
            Precision haircuts, fades, beard trims, and lineups at Citrus Tower
            Blvd. Book online or call the shop to plan your visit.
          </p>
          <div className="mt-6">
            <RatingBadge />
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <BookButton />
            <CallButton />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:px-6 md:grid-cols-2">
        <AddressCard />
        <HoursCard />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
              Sample Service List — To Be Confirmed with Owner
            </p>
            <h2 className="mt-2 font-display text-3xl text-cream">Services</h2>
          </div>
          <Link
            href="/services/"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-brass hover:text-cream"
          >
            View all services
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {previewServices.map((service) => (
            <li
              key={service.slug}
              className="overflow-hidden rounded-sm border border-brass/15 bg-charcoal"
            >
              <SiteImage
                src={service.image}
                alt={service.alt}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5">
                <h3 className="font-display text-2xl text-cream">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-cream/70">
                  {service.summary}
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.14em] text-brass">
                  See current prices on Booksy
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
              Illustrative Concept Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl text-cream">Gallery</h2>
          </div>
          <Link
            href="/gallery/"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-brass hover:text-cream"
          >
            Open the gallery
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {galleryTeaser.map((item) => (
            <li key={item.src} className="overflow-hidden rounded-sm">
              <SiteImage
                src={item.src}
                alt={item.alt}
                className="aspect-square w-full object-cover"
              />
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
