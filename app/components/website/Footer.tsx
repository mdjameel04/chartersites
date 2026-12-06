import Image from "next/image";
import Link from "next/link";
import {
  
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";
import { business } from "@/app/data/business";
import { BsYoutube } from "react-icons/bs";
import { Mail, Phone } from "lucide-react";

const PHONE_DISPLAY = (business as { phone?: string }).phone ?? "(305) 555-0178";
const PHONE_HREF = `tel:${PHONE_DISPLAY.replace(/[^\d+]/g, "")}`;
const EMAIL = (business as { email?: string }).email ?? "info@reelescape.com";

// Lucide mein TripAdvisor icon nahi hai, isliye simple inline SVG
function TripAdvisorIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="7" cy="14" r="3.5" />
      <circle cx="17" cy="14" r="3.5" />
      <circle cx="7" cy="14" r="1" fill="currentColor" />
      <circle cx="17" cy="14" r="1" fill="currentColor" />
      <path d="M2 10.5c3-2.5 6.5-3.5 10-3.5s7 1 10 3.5" />
    </svg>
  );
}

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", icon: FaFacebook },
  { label: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { label: "YouTube", href: "https://youtube.com", icon: BsYoutube },
  { label: "TripAdvisor", href: "https://tripadvisor.com", icon: TripAdvisorIcon },
];

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-[#06182A] text-white">
      <div className="mx-auto grid w-full max-w-[1680px] items-center gap-8 px-5 py-8 sm:px-8 md:grid-cols-2 lg:grid-cols-[auto_auto_auto_auto_auto] lg:justify-between lg:gap-10 lg:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt={`${business.name} logo`}
            width={72}
            height={44}
            className="h-11 w-[72px] object-contain brightness-0 invert"
          />
          <div className="flex flex-col">
            <span className="text-2xl font-bold leading-none tracking-[-0.5px]">
              {business.name}
            </span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/70">
              {business.tagline}
            </span>
          </div>
        </Link>

        {/* Phone */}
        <a href={PHONE_HREF} className="group flex items-center gap-3">
          <Phone className="size-5 shrink-0" aria-hidden="true" />
          <span className="flex flex-col">
            <span className="text-sm font-bold group-hover:underline">
              {PHONE_DISPLAY}
            </span>
            <span className="text-[11px] text-white/70">Call or Text</span>
          </span>
        </a>

        {/* Email */}
        <a href={`mailto:${EMAIL}`} className="group flex items-center gap-3">
          <Mail className="size-5 shrink-0" aria-hidden="true" />
          <span className="flex flex-col">
            <span className="text-sm font-bold group-hover:underline">
              {EMAIL}
            </span>
            <span className="text-[11px] text-white/70">We reply fast!</span>
          </span>
        </a>

        {/* Socials */}
        <ul className="flex items-center gap-5">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-9 place-items-center rounded-full text-white transition hover:bg-white/10 hover:text-[#7CC6E2]"
              >
                <Icon className="size-5" />
              </a>
            </li>
          ))}
        </ul>

        {/* Sign-off */}
        <p className="-rotate-6 font-serif text-2xl italic text-white md:justify-self-end">
          Tight Lines!
        </p>
      </div>

      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-white/60">
       2026 {business.name}. All rights reserved.
      </div>
    </footer>
  );
}