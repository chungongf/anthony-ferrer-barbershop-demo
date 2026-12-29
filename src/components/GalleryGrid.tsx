"use client";

import { useMemo, useState } from "react";
import { SiteImage } from "@/components/SiteImage";
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryFilter,
} from "@/lib/site";

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryFilter>("All");

  const items = useMemo(() => {
    if (filter === "All") {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Gallery filters"
      >
        {GALLERY_FILTERS.map((name) => {
          const selected = filter === name;
          return (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setFilter(name)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm transition-colors ${
                selected
                  ? "border-brass bg-brass text-ink"
                  : "border-brass/30 text-cream hover:border-brass"
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li
            key={item.src}
            className="overflow-hidden rounded-sm border border-brass/15 bg-charcoal"
          >
            <SiteImage
              src={item.src}
              alt={item.alt}
              className="aspect-[4/3] h-full w-full object-cover"
            />
            <p className="px-4 py-3 text-xs uppercase tracking-[0.16em] text-brass">
              {item.category}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
