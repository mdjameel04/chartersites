
"use client";

import Image from "next/image";
import Link from "next/link";
import { Playfair_Display, Manrope } from "next/font/google";
import {
  ArrowRight,
  CalendarCheck,
  MapPin,
  ShieldCheck,
  Star,
  type LucideIcon,
} from "lucide-react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

type TrustItem = {
  icon: LucideIcon;
  label: string;
  filled?: boolean;
};

const TRUST_ITEMS: TrustItem[] = [
  { icon: Star, label: "4.9 (236 Reviews)", filled: true },
  { icon: CalendarCheck, label: "10+ Years Experience" },
  { icon: ShieldCheck, label: "Licensed & Insured" },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className={`${playfair.variable} ${manrope.variable} relative isolate flex min-h-[720px] items-center overflow-hidden bg-[#09283D] sm:min-h-[740px] lg:min-h-[780px]`}
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero.png"
          alt="Premium fishing charter boat cruising across the ocean at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] sm:object-[65%_center] lg:object-[60%_center]"
        />

        {/* Warm cinematic overlay */}
        {/* <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#F4D4AE]/55 via-[#EBC69F]/25 to-transparent"
        /> */}

        {/* Bottom contrast for trust indicators */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061D30]/65 via-transparent to-[#061D30]/10"
        />
      </div>

      {/* Main content */}
      <div className="relative mx-auto w-full max-w-[1680px] px-5 pb-16 pt-32 sm:px-8 lg:px-12 lg:pb-20 lg:pt-36">
        {/* Editorial tagline */}
        <p className="absolute right-6 top-4 hidden max-w-[230px] -rotate-6 text-right font-[family-name:var(--font-playfair)] text-3xl italic leading-tight text-[#FFF8ED] drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] lg:block xl:right-16 xl:text-4xl">
          Catch
          <br />
          Big Dreams!
        </p>

        <div className="max-w-[650px]">
          {/* Location */}
          <div className="mb-5 flex items-center gap-2">
            <MapPin className="size-4 text-[#A85C20]" strokeWidth={2} aria-hidden="true" />

            <span className="font-[family-name:var(--font-manrope)] text-xs font-extrabold uppercase tracking-[0.12em] text-[#173B50] sm:text-sm">
              Key West, Florida
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-[family-name:var(--font-playfair)] text-[2.5rem] font-bold leading-[1.08] tracking-[-0.035em] text-[#10364B] drop-shadow-[0_1px_1px_rgba(255,248,237,0.35)] sm:text-5xl lg:text-[4.25rem] xl:text-[4.5rem]">
            Premium Fishing
            <br />
            Charters in Key West
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-[510px] font-[family-name:var(--font-manrope)] text-[14px] font-medium leading-[1.9] text-[#193D50] sm:text-base lg:text-[17px]">
            Join Captain Mike for an unforgettable offshore fishing experience.
            Target trophy fish, enjoy a comfortable ride, and create lasting
            memories on the water.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {/* Primary CTA */}
            <Link
              href="/#booking"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#F47719] px-6 py-4 font-[family-name:var(--font-manrope)] text-sm font-extrabold text-white shadow-[0_8px_25px_rgba(244,119,25,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FF9640] hover:shadow-[0_14px_32px_rgba(244,119,25,0.4)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09283D] motion-reduce:transition-none sm:px-7"
            >
              Book Your Trip
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>

            {/* Secondary CTA */}
            <Link
              href="/#fishing-trips"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white bg-transparent px-6 py-4 font-[family-name:var(--font-manrope)] text-sm font-bold text-white shadow-sm  transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-[#10364B]/75 hover:shadow-lg active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09283D] motion-reduce:transition-none sm:px-7"
            >
              View Fishing Trips
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Trust indicators */}
          <ul className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            {TRUST_ITEMS.map(({ icon: Icon, label, filled }) => (
              <li
                key={label}
                className="group flex items-center gap-2 font-[family-name:var(--font-manrope)] text-xs font-bold text-[#FFF8ED] transition-colors duration-300 hover:text-[#E9B875] sm:text-sm"
              >
                <Icon
                  className={`size-5 shrink-0 transition-all duration-300 group-hover:-translate-y-0.5 ${filled ? "fill-[#E9B875] text-[#E9B875]" : "text-[#FFF8ED] group-hover:text-[#E9B875]"}`}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
