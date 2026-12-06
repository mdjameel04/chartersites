import Image from "next/image";
import { Star } from "lucide-react";

type Review = {
  name: string;
  location: string;
  avatar: string;
  rating: number;
  quote: string;
};

const REVIEWS: Review[] = [
  {
    name: "john M.",
    location: "Miami, FL",
    avatar: "/images/rev-img.jpg",
    rating: 5,
    quote:
      "Captain Mike was incredible! We caught a massive Mahi-Mahi and had an amazing time. Highly recommend!",
  },
  {
    name: "James T.",
    location: "Orlando, FL",
    avatar: "/images/rev-img2.jpg",
    rating: 5,
    quote:
      "Best fishing trip we've ever had! The boat was spotless and the crew was professional and friendly.",
  },
  {
    name: "mike.",
    location: "Atlanta, GA",
    avatar: "/images/rev-img3.jpg",
    rating: 5,
    quote:
      "Highly recommend! Great experience, amazing fish and beautiful views. Will book again!",
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-0.5"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-5 ${
            i < rating ? "fill-amber-400 text-amber-400" : "text-slate-300"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-24 bg-white px-5 py-10 sm:px-8 lg:px-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1680px]">
        <h2
          id="reviews-heading"
          className="text-2xl font-extrabold tracking-tight text-[#0B2338] sm:text-3xl"
        >
          What Our Guests Say
        </h2>

        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <li key={review.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-[#E3EEF3] bg-white p-5 shadow-md shadow-[#0B2338]/5">
                <Stars rating={review.rating} />

                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-[#0B2338]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-5 flex items-center gap-3">
                  <Image
                    src={review.avatar}
                    alt={`${review.name} photo`}
                    width={44}
                    height={44}
                    className="size-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#0B2338]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#66808D]">{review.location}</p>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}