import React from "react";
import Navbar from "./components/website/Navbar";
import Herosection from "./components/website/Herosection";
import PopularTrips from "./components/website/PopularTrips";
import TrophyGallery from "./components/website/TrophyGallery";
import Reviews from "./components/website/Reviews";
import FinalCta from "./components/website/FinalCTA";
import Footer from "./components/website/Footer";

import { demoBusinesses } from "./data/demo-business";

export default function Page() {
  const business = demoBusinesses.find(
    (item) => item.slug === "reel-escape"
  );

  if (!business) {
    throw new Error("Reel Escape business not found");
  }

  

  return (


    <div>
      <Navbar business={business} />
      <Herosection />
      <PopularTrips />
      <TrophyGallery />
      <Reviews />
      <FinalCta />
      <Footer business={business} />
    </div>
  );
}