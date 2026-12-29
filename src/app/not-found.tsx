import Link from "next/link";
import { BookButton } from "@/components/BookButton";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
        Page not found
      </p>
      <h1 className="mt-3 font-display text-4xl text-cream">
        That page is not in this demonstration
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-cream/75">
        Return home, or book on Booksy if you were trying to schedule a visit.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-sm border border-brass/50 px-5 text-sm font-semibold text-cream"
        >
          Back home
        </Link>
        <BookButton />
      </div>
    </section>
  );
}
