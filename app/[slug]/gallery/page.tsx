import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getBusiness } from "@/lib/getBusiness";
import Navbar from "@/app/components/website/Navbar";
import GalleryGrid from "@/app/components/website/GalleryGrid";
import Footer from "@/app/components/website/Footer";



type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const business = await getBusiness(slug);
  if (!business) return {};
  return {
    title: `Trophy Catch Gallery | ${business.name}`,
    description: `Photos from fishing charters with ${business.name} in ${business.location}.`,
  };
}

export default async function GalleryPage({ params }: Params) {
  const { slug } = await params;
  const business = await getBusiness(slug);
  if (!business) notFound();

  return (
    <div
      className="min-h-screen bg-white"
    >
      <Navbar business={business} />

      <main className="mx-auto max-w-7xl px-6 pb-20 pt-28">
        <Link
          href={`/${business.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--brand)] hover:underline"
        >
          <ArrowLeft size={16} /> Back to {business.name}
        </Link>

        <header className="mb-10 mt-4">
          <h1 className="text-3xl font-bold text-slate-900 md:text-5xl">
            Trophy Catch Gallery
          </h1>
          <p className="mt-3 text-slate-600">
            {business.gallery.length > 0
              ? `${business.gallery.length} photos from our trips out of ${business.location}.`
              : `Fresh catches from ${business.location} coming soon.`}
          </p>
        </header>

        <GalleryGrid
          images={business.gallery}
          altPrefix={`${business.name} fishing catch`}
        />

        <div className="mt-16 rounded-2xl bg-[var(--brand)] px-8 py-10 text-center text-white">
          <h2 className="text-2xl font-bold">Want your photo here?</h2>
          <p className="mt-2 opacity-90">Book a trip and catch your own trophy.</p>
          <Link
            href={`/${business.slug}/book`}
            className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 hover:bg-slate-100"
          >
            Book Your Trip
          </Link>
        </div>
      </main>

      <Footer business={business} />
    </div>
  );
}