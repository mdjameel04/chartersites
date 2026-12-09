import { Boat, Business } from "../types/business";

export const demoBusinesses: Business[] = [
  {
    slug: "reel-escape",
    name: "Reel Escape",
    location: "Key West, Florida",
    phone: "+1 305 555 0101",
    email: "info@reelescape.com",
    gallery: Array.from(
      { length: 12 },
      (_, i) => `/demo/reel-escape/gallery-${i + 1}.jpg`
    ),
    boat: {
  name: "Reel Escape",
  type: "38' Offshore Sportfisher",
  description:
    "Our flagship vessel is built for comfort and performance. Spacious deck, shaded cabin, and the electronics to put you on fish fast.",
  lengthFt: 38,
  maxGuests: 6,
  engine: "Twin Yamaha 300HP",
  yearBuilt: 2021,
  features: [
    "Air-conditioned cabin",
    "Clean onboard restroom",
    "Fish finder & GPS",
    "Premium rods & reels",
    "Bluetooth sound system",
    "Life jackets for all ages",
  ],
  images: [
    "/demo/reel-escape/boat-1.jpg",
    "/demo/reel-escape/boat-2.jpg",
    "/demo/reel-escape/boat-3.jpg",
    "/demo/reel-escape/boat-4.jpg",
  ],
},
  },
  {
    slug: "captain-mike",
    name: "Captain Mike Charters",
    location: "Miami, Florida",
    phone: "+1 305 555 0202",
    email: "hello@captainmike.com", 
    gallery: [
      "/demo/captain-mike/gallery-1.jpg",
      "/demo/captain-mike/gallery-2.jpg",
    ],
  },
  {
    slug: "new-captain", // empty state test ke liye
    name: "New Captain Charters",
    location: "Tampa, Florida",
    phone: "+1 813 555 0303",
    email: "hi@newcaptain.com",
    gallery: [],
    
  },
];




