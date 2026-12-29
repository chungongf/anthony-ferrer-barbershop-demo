import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Gallery | Anthony Ferrer Barber shop",
  description:
    "Illustrative concept showcase of fades, classic cuts, beard work, and barbershop interiors for the Clermont demonstration site.",
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        eyebrow="Illustrative Concept Showcase"
        title="A look at the craft"
        body="These images are original concept photography for this demonstration. They are not photos of the shop, and they should be replaced with owner-approved pictures."
      />
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <GalleryGrid />
      </section>
      <CtaBand />
    </>
  );
}
