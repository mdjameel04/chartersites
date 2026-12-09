
import React from "react";
import { notFound } from "next/navigation";

import Navbar from "../components/website/Navbar";
import Footer from "../components/website/Footer";
import { demoBusinesses } from "../data/demo-business";
import HeroSection from "../components/website/Herosection";
import PopularTrips from "../components/website/PopularTrips";
import TrophyGallery from "../components/website/TrophyGallery";
import Reviews from "../components/website/Reviews";
import FinalCta from "../components/website/FinalCTA";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export const instant = false;

export default async function BusinessPage({ params }: Props) {
  const { slug } = await params;

  const business = demoBusinesses.find(
    (item) => item.slug === slug
  );

  if (!business) {
    notFound();
  }

  return (
    <main className="text-black">
      <Navbar business={business} />
 <HeroSection />
      <PopularTrips />
      <TrophyGallery />
      <Reviews />
      <FinalCta />
     

      <Footer business={business} />
    </main>
  );
}
