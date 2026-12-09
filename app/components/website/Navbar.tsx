
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import type { Business } from "@/app/types/business";

const navLinks = [
  { label: "Home", href: "/", id: "home" },
  { label: "Fishing Trips", href: "/#fishing-trips", id: "fishing-trips" },
  { label: "Our Boat", href: "/#boat", id: "boat" },
  { label: "About Captain", href: "/#about", id: "about" },
  { label: "Gallery", href: "/#gallery", id: "gallery" },
  { label: "Reviews", href: "/#reviews", id: "reviews" },
];

export default function Navbar({
  business,
}: {
  business: Business;
}) {
  const [active, setActive] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const PHONE_DISPLAY = business.phone;
  const PHONE_HREF = `tel:${PHONE_DISPLAY.replace(/[^\d+]/g, "")}`;

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 w-full px-4 pt-3 sm:px-6">
      <nav className="relative mx-auto flex h-[68px] w-full max-w-[1680px] items-center justify-between rounded-2xl border border-transparent bg-transparent px-2 sm:px-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 justify-self-start"
        >
          <Image
            src="/images/logo.png"
            alt={`${business.name} logo`}
            height={68}
            width={68}
            className="h-12 w-20 object-contain"
          />

          <div className="flex flex-col justify-center">
            <span className="text-[22px] font-bold leading-none tracking-[-1px] text-[#0B2338] sm:text-[24px]">
              {business.name}
            </span>

            <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.16em] text-[#66808D] sm:block">
              {business.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navLinks.map((item) => {
            const isActive = active === item.id;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setActive(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative inline-block py-5 text-[16px] font-semibold transition-colors hover:text-[#1A7FA8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A7FA8] ${
                    isActive ? "text-sunset" : "text-white"
                  }`}
                >
                  {item.label}

                  {isActive && (
                    <span className="absolute inset-x-0 bottom-3 h-0.5 rounded-full bg-[#1A7FA8]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Side */}
        <div className="hidden items-center justify-self-end gap-3 lg:flex">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 rounded-lg border border-[#1A7FA8] px-4 py-2 text-[13px] font-bold text-[#1A7FA8] transition hover:bg-[#1A7FA8] hover:text-white"
          >
            <Phone size={15} aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>

          <Link
            href="/#booking"
            className="flex items-center gap-1.5 rounded-lg bg-sunset px-5 py-2.5 text-[13px] font-bold text-white transition hover:brightness-110"
          >
            Book a Trip
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-xl p-2.5 text-[#0B2338] transition-colors hover:bg-white/60 lg:hidden"
        >
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="absolute inset-x-3 top-[72px] rounded-2xl border border-black/5 bg-white p-4 shadow-xl lg:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      setActive(item.id);
                      closeMenu();
                    }}
                    className={`block rounded-xl px-4 py-3 text-base font-bold hover:bg-[#F2F7FA] ${
                      active === item.id
                        ? "text-[#1A7FA8]"
                        : "text-[#0B2338]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-3 grid gap-2">
              <a
                href={PHONE_HREF}
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#1A7FA8] px-5 py-3 font-bold text-[#1A7FA8]"
              >
                <Phone size={16} aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>

              <Link
                href="/#booking"
                onClick={closeMenu}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-sunset px-5 py-3 text-center font-bold text-white"
              >
                Book a Trip
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
