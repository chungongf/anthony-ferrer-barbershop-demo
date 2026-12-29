import { SITE } from "@/lib/site";

type BookButtonProps = {
  className?: string;
  label?: string;
};

export function BookButton({
  className = "",
  label = "Book an Appointment",
}: BookButtonProps) {
  return (
    <a
      href={SITE.booksy}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center rounded-sm bg-brown px-5 py-3 text-center text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-brown-hover ${className}`}
    >
      {label}
    </a>
  );
}
