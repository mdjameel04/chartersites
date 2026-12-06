
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

 type Photo ={
  src: string,
  alt : string
}


const PHOTOS: Photo[] = [
  { src: "/images/gallery/mahi-1.webp", alt: "Angler holding a mahi-mahi on deck" },
  { src: "/images/gallery/group-1.webp", alt: "Group of guests with their catch" },
  { src: "/images/gallery/tuna-1.webp", alt: "Captain with a large yellowfin tuna" },
  { src: "/images/gallery/sailfish-1.webp", alt: "Sailfish leaping out of the water" },
  { src: "/images/gallery/group-2.webp", alt: "Family holding a big catch together" },
  { src: "/images/gallery/mahi-2.webp", alt: "Guests celebrating a mahi-mahi catch" },
];


function TrophyGallery() {
  return (
    <section className='bg-[#faf8fc] py-8 px-5'>
      <div className='mx-auto w-full max-w-[1680px]'>
      {/* header */}
         <div className="mx-auto w-full max-w-[1680px]">
        {/* Header */}
        <div className="flex items-end justify-between gap-4">
          <h2
            id="gallery-heading"
            className="text-2xl font-extrabold tracking-tight text-[#0B2338] sm:text-3xl"
          >
            Trophy Catch Gallery
          </h2>

          <Link
            href="/gallery"
            className="shrink-0 text-xs font-bold text-[#1A7FA8] hover:underline sm:text-sm"
          >
            View Full Gallery →
          </Link>
        </div>

        {/* Grid: mobile 2 col, desktop 3 col x 2 rows */}
        <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {PHOTOS.map((photo) => (
            <li
              key={photo.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EAF6F8]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </li>
          ))}
        </ul>

        
        </div>


      </div>
    </section>
  )
}

export default TrophyGallery
