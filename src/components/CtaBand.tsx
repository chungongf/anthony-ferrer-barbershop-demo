import { BookButton } from "@/components/BookButton";
import { CallButton } from "@/components/CallButton";
import { SITE } from "@/lib/site";

export function CtaBand({
  title = "Ready for a fresh cut?",
  body = "Book online on Booksy or call the shop. This demonstration site does not take live appointments.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="border-y border-brass/20 bg-charcoal">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
            {SITE.city}
          </p>
          <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-cream/75">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <BookButton />
          <CallButton />
        </div>
      </div>
    </section>
  );
}
