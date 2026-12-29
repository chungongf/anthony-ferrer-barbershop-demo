import { SITE } from "@/lib/site";

export function RatingBadge({ className = "" }: { className?: string }) {
  return (
    <p
      className={`inline-flex min-h-11 items-center rounded-full border border-brass/40 bg-charcoal/80 px-4 py-2 text-sm font-medium tracking-wide text-brass ${className}`}
    >
      {SITE.ratingBadge}
    </p>
  );
}
