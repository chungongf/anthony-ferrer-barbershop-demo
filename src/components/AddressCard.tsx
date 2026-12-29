import { SITE } from "@/lib/site";

export function AddressCard() {
  return (
    <section className="rounded-sm border border-brass/20 bg-charcoal p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
        Visit the shop
      </p>
      <h2 className="mt-2 font-display text-2xl text-cream">{SITE.name}</h2>
      <address className="mt-4 not-italic text-sm leading-7 text-cream/80">
        {SITE.addressLine}
        <br />
        {SITE.addressCity}
      </address>
      <div className="mt-5 flex flex-col gap-3">
        <a
          href={SITE.phoneTel}
          className="inline-flex min-h-11 items-center text-sm font-semibold text-brass hover:text-cream"
        >
          {SITE.phoneDisplay}
        </a>
        <a
          href={`mailto:${SITE.email}`}
          className="inline-flex min-h-11 items-center break-all text-sm text-cream/80 hover:text-brass"
        >
          {SITE.email}
        </a>
        <a
          href={SITE.mapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-cream underline decoration-brass/60 underline-offset-4 hover:text-brass"
        >
          Get directions
        </a>
      </div>
    </section>
  );
}
