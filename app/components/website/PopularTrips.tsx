
import { ArrowRight, Clock, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type Trip = {
  title: string;
  image: string;
  hours: number;
  people: string;
  description: string;
  price: number;
  popular?: boolean;
};

const TRIPS: Trip[] = [
  {
    title: "Bay Fishing",
    image: "/images/bay-fishing.png",
    hours: 4,
    people: "Up to 6 People",
    description:
      "Perfect for families and beginners. Enjoy a fun-filled day on the water.",
    price: 550,
    popular: true,
  },
  {
    title: "Reef Fishing",
    image: "/images/reef-fishing.png",
    hours: 6,
    people: "Up to 6 People",
    description:
      "More time, more action. Ideal for anglers looking for bigger catches.",
    price: 750,
  },
  {
    title: "Wreck Fishing",
    image: "/images/Wreck-fishing.png",
    hours: 8,
    people: "Up to 6 People",
    description:
      "Our ultimate fishing adventure. Target trophy species like Tuna, Mahi, Wahoo and more.",
    price: 1100,
  },
  {
    title: "Offshore Fishing",
    image: "/images/offshore.png",
    hours: 8,
    people: "Up to 6 People",
    description:
      "Our ultimate fishing adventure. Target trophy species like Tuna, Mahi, Wahoo and more.",
    price: 1100,
  },
];

function PopularTrips() {
  return (
    <section className="bg-[#f8fafc] px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
      <div className="mx-auto w-full max-w-[1680px]">

        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2
              id="trips-heading"
              className="text-2xl font-extrabold tracking-tight text-[#0B2338] sm:text-[24px] md:text-[46px] lg:text-[52px]"
            >
              Popular Fishing Trips
            </h2>

            <p className="mt-1 text-sm text-[#3D5566] sm:text-base">
              Choose from our most popular fishing adventures
            </p>
          </div>

          <Link
            href="/#booking"
            className="shrink-0 text-sm font-bold text-[#1A7FA8] hover:underline sm:text-base"
          >
            View All Trips →
          </Link>
        </div>

        {/* Cards */}
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {TRIPS.map((trip) => (
            <li key={trip.title}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3EEF3] bg-white shadow-md shadow-[#0B2338]/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">

                {/* Image */}
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={trip.image}
                    alt={trip.title}
                    fill
                    className="object-cover  transition duration-500 hover:scale-105"
                  />

                  {trip.popular && (
                    <span className="absolute right-3 top-3 rounded-md bg-[#1A7FA8] px-2.5 py-1 text-[11px] font-bold text-white">
                      Most Popular
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-extrabold text-[#0B2338]">
                    {trip.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-[#3D5566]">
                    <span className="flex items-center gap-1.5">
                      <Clock
                        className="size-4 text-[#1A7FA8]"
                        aria-hidden="true"
                      />
                      {trip.hours} Hours
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Users
                        className="size-4 text-[#1A7FA8]"
                        aria-hidden="true"
                      />
                      {trip.people}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#3D5566]">
                    {trip.description}
                  </p>

                  {/* Price and Button */}
                  <div className="mt-auto flex items-end justify-between gap-2 pt-5">
                    <p className="text-[#0B2338]">
                      <span className="mr-1 text-xs font-semibold">
                        From
                      </span>

                      <span className="text-3xl font-extrabold tracking-tight">
                        ${trip.price.toLocaleString("en-US")}
                      </span>
                    </p>

                    <Link
                      href="/#booking"
                      className="group inline-flex items-center gap-1.5 rounded-lg border border-[#1A7FA8] px-4 py-2.5 text-sm font-bold text-[#1A7FA8] transition hover:bg-[#1A7FA8] hover:text-white"
                    >
                      Book Now

                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}

export default PopularTrips;
