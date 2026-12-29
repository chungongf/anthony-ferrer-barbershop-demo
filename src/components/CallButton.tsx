import { SITE } from "@/lib/site";

type CallButtonProps = {
  className?: string;
  label?: string;
};

export function CallButton({
  className = "",
  label = `Call ${SITE.phoneDisplay}`,
}: CallButtonProps) {
  return (
    <a
      href={SITE.phoneTel}
      className={`inline-flex min-h-11 items-center justify-center rounded-sm border border-brass/70 px-5 py-3 text-center text-sm font-semibold tracking-wide text-cream transition-colors hover:border-brass hover:bg-cream/5 ${className}`}
    >
      {label}
    </a>
  );
}
