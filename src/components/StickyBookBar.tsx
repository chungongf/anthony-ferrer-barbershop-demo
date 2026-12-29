import { SITE } from "@/lib/site";

export function StickyBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-brass/25 bg-ink/95 p-3 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3">
        <a
          href={SITE.phoneTel}
          className="inline-flex min-h-11 items-center justify-center rounded-sm border border-brass/70 text-sm font-semibold text-cream"
        >
          Call
        </a>
        <a
          href={SITE.booksy}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-sm bg-brown text-sm font-semibold text-cream hover:bg-brown-hover"
        >
          Book
        </a>
      </div>
    </div>
  );
}
