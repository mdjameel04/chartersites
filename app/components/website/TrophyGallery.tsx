import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  Check,
  Cookie,
  Droplets,
  Glasses,
  Package,
  ShieldCheck,
  Shirt,
  type LucideIcon,
} from "lucide-react";

type Photo = {
  src: string;
  alt: string;
};

type BringItem = {
  label: string;
  icon: LucideIcon;
};

const PHOTOS: Photo[] = [
  { src: "/gallery/img1.jpg", alt: "Angler holding a mahi-mahi on deck" },
  { src: "/gallery/img6.jpg", alt: "Group of guests with their catch" },
  { src: "/gallery/img3.jpg", alt: "Captain with a large yellowfin tuna" },
  { src: "/gallery/img2.jpg", alt: "Sailfish leaping out of the water" },
  { src: "/gallery/img5.jpg", alt: "Family holding a big catch together" },
  { src: "/gallery/img4.jpg", alt: "Guests celebrating a mahi-mahi catch" },
];

const INCLUDED: string[] = [
  "Florida Saltwater Fishing Licenses",
  "High-Quality Rods & Reels",
  "Live Bait & Tackle",
  "Ice and Cooler",
  "Fish Cleaning & Bagging",
];

const BRING: BringItem[] = [
  { label: "Sunglasses", icon: Glasses },
  { label: "Sunscreen (no spray)", icon: Droplets },
  { label: "Snacks & Drinks", icon: Cookie },
  { label: "Hat or Cap", icon: Shirt },
  { label: "Cooler for your fillets", icon: Package },
];

function TrophyGallery() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-[#faf8fc] px-5 py-8"
    >
      <div className="mx-auto grid w-full max-w-[1680px] gap-6 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-8">
        {/* ───────── LEFT: Gallery ───────── */}
        <div>
          {/* Header */}
          <div className="flex items-end justify-between gap-4">
            <h2
              id="gallery-heading"
              className="text-2xl font-extrabold tracking-tight text-[#0B2338] sm:text-3xl"
            >
              Trophy Catch Gallery
            </h2>

            <Link
              href="/gallery"
              className="shrink-0 text-xs font-bold text-[#1A7FA8] hover:underline sm:text-sm"
            >
              View Full Gallery →
            </Link>
          </div>

          {/* Grid: mobile 2 col, desktop 3 col x 2 rows */}
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {PHOTOS.map((photo) => (
              <li
                key={photo.src}
                className="group relative aspect-[3/2] overflow-hidden rounded-xl bg-[#EAF6F8]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1280px) 20vw, (min-width: 640px) 30vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </li>
            ))}
          </ul>
        </div>

        {/* ───────── RIGHT: Info cards ───────── */}
        <div className="grid gap-4 md:grid-cols-3">
          {/* What's Included */}
          <article className="rounded-2xl bg-[#E4F6F6] p-5">
            <h3 className="text-lg font-extrabold text-[#0B2338]">
              What&apos;s Included
            </h3>
            <ul className="mt-4 space-y-3.5">
              {INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#1F3A4D]"
                >
                  <Check
                    aria-hidden="true"
                    strokeWidth={3}
                    className="mt-0.5 size-4 shrink-0 text-[#1FA971]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* What to Bring */}
          <article className="rounded-2xl bg-[#E4F6F6] p-5">
            <h3 className="text-lg font-extrabold text-[#0B2338]">
              What to Bring
            </h3>
            <ul className="mt-4 space-y-3">
              {BRING.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 text-sm font-medium text-[#1F3A4D]"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-[#BFE6E8] text-[#1A7F8E]">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Weather Guarantee */}
          <article className="flex flex-col items-center rounded-2xl bg-[#E4F6F6] p-5 text-center">
            <ShieldCheck
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-9 text-[#0B2338]"
            />
            <h3 className="mt-2 text-lg font-extrabold leading-tight text-[#1A7F8E]">
              100% Weather
              <br />
              Guarantee
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#1F3A4D]">
              If Captain Mike cancels due to rough seas or storms, you get a
              free reschedule or 100% full refund.
            </p>
            <Link
              href="/policy"
              className="mt-auto pt-4 text-sm font-bold text-[#1A7F8E] hover:underline"
            >
              Our Policy →
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

export default TrophyGallery;