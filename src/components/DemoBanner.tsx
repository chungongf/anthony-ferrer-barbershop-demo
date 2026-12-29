import { SITE } from "@/lib/site";

export function DemoBanner() {
  return (
    <div className="border-b border-brass/25 bg-charcoal px-4 py-2.5 text-center text-[0.7rem] leading-relaxed tracking-wide text-brass sm:text-xs">
      {SITE.demoBanner}
    </div>
  );
}
