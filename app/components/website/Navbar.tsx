"use client"

import { business } from "@/app/data/business";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/", id: "home" },
  { label: "Fishing Trips", href: "/#fishing-trips", id: "fishing-trips" },
  { label: "Our Boat", href: "/#boat", id: "boat" },
  { label: "About Captain", href: "/#about", id: "about" },
  { label: "Gallery", href: "/#gallery", id: "gallery" },
  { label: "Reviews", href: "/#reviews", id: "reviews" },
]

// Design wala phone number — business.phone ho to wo use hoga

const PHONE_DISPLAY = (business as {phone? :string}).phone?? "13055550178"
const PHONE_HREF = `tel:${PHONE_DISPLAY.replace(/[^\d+]/g,"")}`;

function Navbar() {
 const [active, setActive] = useState<string>("home");
 const [mobileOpen, setMobileOpen] = useState(false);
 const closeMenu = ()=>setMobileOpen(false)
 
  return (
    <header className=" fixed inset-0 top-0 z-50 w-full px-4 pt-3 sm:px-6">
      <nav className="relative mx-auto flex items-center justify-between h-[68px] w-full max-w-[1680px] rounded-2xl border border-transparent bg-transparent px-2 sm:px-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8 ">
        {/* logo */}
        <Link
          href={"/"}
          className="flex shrink-0 gap-2 items-center justify-self-start"
        >
          <Image
            src={"/images/logo.png"}
            alt="logo"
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

       {/* Desktop links  */}

       <ul className=" hidden lg:flex gap-7 items-center xl:gap-10 ">
       {navLinks.map((item)=>{
         const isActive = active === item.id;
          return (
       <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative inline-block py-5 text-[15px] font-semibold transition-colors hover:text-[#1A7FA8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A7FA8] ${
                    isActive ? "text-[#0B2338]" : "text-[#3D5566]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-3 h-0.5 rounded-full bg-[#1A7FA8]" />
                  )}
                </Link>
              </li>
)})}
 </ul>

{/* Right side: phone + CTA + hamburger */}
        <div className="flex items-center gap-3 justify-self-end">
          <a
            href={PHONE_HREF}
            className="hidden items-center gap-2 rounded-lg border border-[#1A7FA8] px-4 py-2 text-[13px] font-bold text-[#1A7FA8] transition hover:bg-[#1A7FA8] hover:text-white lg:inline-flex"
          >
            <Phone size={15} aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>

          <Link
            href="/#booking"
            className="hidden items-center gap-1.5 rounded-lg bg-sunset px-5 py-2.5 text-[13px] font-bold text-white transition hover:brightness-110 lg:flex "
          >
            Book a Trip
            <ArrowRight  size={15} aria-hidden="true" />
          </Link>

 </div>

{/* MOBILE TOGGLE */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-xl p-2.5 text-[#0B2338] transition-colors hover:bg-white/60 lg:hidden"
        >
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

{/* MOBILE MENU */} 

 {mobileOpen && (
     <div
          id="mobile-menu"
          className={`absolute inset-x-3 top-[72px] origin-top rounded-2xl border border-black/5 bg-white p-4 shadow-xl transition-all duration-200 lg:hidden ${
            mobileOpen
              ? "visible scale-100 opacity-100"
              : "invisible scale-95 opacity-0"
          }`}
        >
          <ul className="flex flex-col">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className={`block rounded-xl px-4 py-3 text-base font-bold hover:bg-[#F2F7FA] ${
                    active === item.id ? "text-[#1A7FA8]" : "text-[#0B2338]"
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

export default Navbar;
