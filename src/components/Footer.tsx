import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-brass/15 bg-charcoal">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-cream">{SITE.name}</p>
          <p className="mt-3 text-sm leading-7 text-cream/70">
            {SITE.addressFull}
          </p>
          <a
            href={SITE.phoneTel}
            className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-brass"
          >
            {SITE.phoneDisplay}
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="flex min-h-11 items-center break-all text-sm text-cream/75 hover:text-brass"
          >
            {SITE.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
            Pages
          </p>
          <ul className="mt-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-sm text-cream/80 hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
            Book
          </p>
          <p className="mt-3 text-sm leading-7 text-cream/70">
            Appointments are booked on the existing Booksy page. This
            demonstration does not process bookings.
          </p>
          <a
            href={SITE.booksy}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-brass hover:text-cream"
          >
            Book an Appointment
          </a>
        </div>
      </div>
      <div className="border-t border-brass/15 px-4 py-5 sm:px-6">
        <p className="mx-auto max-w-6xl text-xs leading-6 text-cream/60">
          This is an independent demonstration concept and is not affiliated
          with or endorsed by Anthony Ferrer Barber shop. Services, hours,
          barber details, and imagery are placeholders to confirm with the
          owner.
        </p>
      </div>
    </footer>
  );
}
