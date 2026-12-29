import { SAMPLE_HOURS } from "@/lib/site";

export function HoursCard() {
  return (
    <section className="rounded-sm border border-brass/20 bg-charcoal p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
        Sample Hours — To Be Confirmed
      </p>
      <h2 className="mt-2 font-display text-2xl text-cream">Hours</h2>
      <ul className="mt-4 divide-y divide-cream/10">
        {SAMPLE_HOURS.map((row) => (
          <li
            key={row.day}
            className="flex items-center justify-between gap-4 py-2.5 text-sm"
          >
            <span className="text-cream">{row.day}</span>
            <span className="text-cream/70">{row.hours}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
