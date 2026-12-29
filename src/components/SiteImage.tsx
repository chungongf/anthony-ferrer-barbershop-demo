import { withBasePath } from "@/lib/paths";

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function SiteImage({ src, alt, className, priority }: SiteImageProps) {
  return (
    // Static export + GitHub Pages basePath: public files must be prefixed.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBasePath(src)}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
