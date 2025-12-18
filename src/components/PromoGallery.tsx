"use client";

import Image from "next/image";

const galleryImages = [
  {
    id: 1,
    src: "/images/promo1.jpg",
    alt: "TRISKN skincare products",
    span: "col-span-2 row-span-2",
  },
  {
    id: 2,
    src: "/images/promo2.jpg",
    alt: "Natural ingredients",
    span: "col-span-1 row-span-1",
  },
  {
    id: 3,
    src: "/images/promo3.jpg",
    alt: "Skincare routine",
    span: "col-span-1 row-span-1",
  },
  {
    id: 4,
    src: "/images/product1.png",
    alt: "Clinical testing",
    span: "col-span-1 row-span-2",
  },
  {
    id: 5,
    src: "/images/product2.png",
    alt: "Premium packaging",
    span: "col-span-1 row-span-1",
  },
];

export default function PromoGallery() {
  return (
    <section className="py-20 md:py-28 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">
            Our Story
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight">
            The TRISKN Experience
          </h2>
          <div className="mt-6 w-16 h-px bg-gray-300 mx-auto" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className={`relative overflow-hidden rounded-lg ${image.span} group`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* Brand Statement */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-light">
            At TRISKN, we believe in the power of science-backed formulations.
            Every product is crafted with precision, tested clinically, and
            designed to deliver visible results.
          </p>
        </div>
      </div>
    </section>
  );
}

