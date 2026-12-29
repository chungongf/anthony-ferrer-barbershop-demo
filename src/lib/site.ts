export const SITE = {
  name: "Anthony Ferrer Barber shop",
  shortName: "Anthony Ferrer",
  city: "Clermont, FL",
  addressLine: "2920 Citrus Tower Blvd Unit b",
  addressCity: "Clermont, FL 34711",
  addressFull: "2920 Citrus Tower Blvd Unit b, Clermont, FL 34711",
  phoneDisplay: "(352) 227-3597",
  phoneTel: "tel:+13522273597",
  email: "anthonyferrersalon@gmail.com",
  booksy:
    "https://booksy.com/en-us/686719_anthony-ferrer-barbershop_barber-shop_15793_clermont",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=2920+Citrus+Tower+Blvd+Unit+b+Clermont+FL+34711",
  mapsEmbed:
    "https://maps.google.com/maps?q=2920+Citrus+Tower+Blvd+Unit+b+Clermont+FL+34711&output=embed",
  googleReviews:
    "https://www.google.com/search?q=Anthony+Ferrer+Barber+shop+Clermont+FL+reviews",
  ratingBadge: "4.8 ★ • 172 Google Reviews",
  siteUrl: "https://chungongf.github.io/anthony-ferrer-barbershop-demo/",
  title: "Anthony Ferrer Barber shop | Barber in Clermont, FL",
  description:
    "Haircuts, fades, beard trims and lineups in Clermont, FL at 2920 Citrus Tower Blvd. Book online or call Anthony Ferrer Barber shop at (352) 227-3597.",
  demoBanner:
    "Independent Website Demonstration Concept — Prepared for Anthony Ferrer Barber shop (Clermont, FL) • Not an official or live business website",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/about/", label: "About" },
  { href: "/reviews/", label: "Reviews" },
  { href: "/contact/", label: "Book & Contact" },
] as const;

export const SAMPLE_HOURS = [
  { day: "Monday", hours: "9:00 AM – 7:00 PM" },
  { day: "Tuesday", hours: "9:00 AM – 7:00 PM" },
  { day: "Wednesday", hours: "9:00 AM – 7:00 PM" },
  { day: "Thursday", hours: "9:00 AM – 7:00 PM" },
  { day: "Friday", hours: "9:00 AM – 7:00 PM" },
  { day: "Saturday", hours: "9:00 AM – 6:00 PM" },
  { day: "Sunday", hours: "Closed" },
] as const;

export const SERVICES = [
  {
    slug: "haircuts",
    name: "Haircuts",
    summary:
      "Classic and contemporary cuts shaped with clippers, scissors, and a clean finish.",
    image: "/images/service-haircuts.webp",
    alt: "Barber scissors, clippers, razor, comb, and shaving brush on a wooden counter",
  },
  {
    slug: "fades",
    name: "Skin/Taper Fades",
    summary:
      "Skin fades and taper fades blended from the neckline up for a sharp silhouette.",
    image: "/images/service-fades.webp",
    alt: "Back of a head showing a clean skin fade haircut",
  },
  {
    slug: "beard",
    name: "Beard Trim & Shape-Up",
    summary:
      "Beard trims and shape-ups that tidy the cheek line, neckline, and overall length.",
    image: "/images/service-beard.webp",
    alt: "Clippers and comb on a charcoal towel with trimmed hair",
  },
  {
    slug: "lineups",
    name: "Lineups/Edge-Ups",
    summary:
      "Crisp hairline, temple, and neckline work for a finished, defined look.",
    image: "/images/service-lineups.webp",
    alt: "Barber using a razor and comb on the nape of a neck",
  },
  {
    slug: "kids",
    name: "Kids' Cuts",
    summary:
      "Patient cuts for younger clients, finished neatly and comfortably in the chair.",
    image: "/images/service-kids.webp",
    alt: "Child seated in a barber chair, viewed from behind",
  },
  {
    slug: "shave",
    name: "Hot Towel Shave",
    summary:
      "A traditional hot towel shave with lather, straight razor, and a close finish.",
    image: "/images/service-shave.webp",
    alt: "Hot towel, shaving brush, lather bowl, and straight razor on a wooden tray",
  },
] as const;

export const GALLERY_FILTERS = [
  "All",
  "Fades",
  "Classic Cuts",
  "Beard Work",
  "The Shop",
] as const;

export type GalleryFilter = (typeof GALLERY_FILTERS)[number];

export const GALLERY_ITEMS = [
  {
    src: "/images/gallery-fade-1.webp",
    alt: "High skin fade viewed from behind",
    category: "Fades",
  },
  {
    src: "/images/gallery-fade-2.webp",
    alt: "Taper fade from the back of the head",
    category: "Fades",
  },
  {
    src: "/images/gallery-fade-3.webp",
    alt: "Mid fade haircut from a rear angle",
    category: "Fades",
  },
  {
    src: "/images/gallery-classic-1.webp",
    alt: "Classic short haircut viewed from behind in a barber chair",
    category: "Classic Cuts",
  },
  {
    src: "/images/gallery-classic-2.webp",
    alt: "Scissors and comb cutting hair from above",
    category: "Classic Cuts",
  },
  {
    src: "/images/gallery-beard-1.webp",
    alt: "Close-up of a shaped beard along the jaw",
    category: "Beard Work",
  },
  {
    src: "/images/gallery-beard-2.webp",
    alt: "Clippers edging a neckline from behind the chair",
    category: "Beard Work",
  },
  {
    src: "/images/gallery-shop-1.webp",
    alt: "Empty vintage black leather barber chair",
    category: "The Shop",
  },
  {
    src: "/images/gallery-shop-2.webp",
    alt: "Barbershop mirrors and stations with warm lighting",
    category: "The Shop",
  },
  {
    src: "/images/gallery-shop-3.webp",
    alt: "Wooden shelf with clippers, brushes, and folded towels",
    category: "The Shop",
  },
] as const;

export const REVIEW_THEMES = [
  {
    title: "Sharp Fades & Clean Lineups",
    body: "Placeholder theme for public comments about fade work, blending, and finished edges. Replace with real excerpts after owner permission.",
  },
  {
    title: "Friendly Atmosphere",
    body: "Placeholder theme for public comments about the in-chair experience and shop feel. Replace with real excerpts after owner permission.",
  },
  {
    title: "Easy Booking",
    body: "Placeholder theme for public comments about scheduling a visit. Replace with real excerpts after owner permission.",
  },
  {
    title: "Consistent Results",
    body: "Placeholder theme for public comments about repeat visits and reliable cuts. Replace with real excerpts after owner permission.",
  },
] as const;
