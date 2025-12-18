"use client";

import Image from "next/image";

const categories = [
  {
    id: 1,
    name: "Serum",
    href: "#serum",
    image: "/images/product1.png",
    description: "Concentrated formulas for targeted care",
  },
  {
    id: 2,
    name: "Moisturizer",
    href: "#moisturizer",
    image: "/images/product2.png",
    description: "Deep hydration for all skin types",
  },
  {
    id: 3,
    name: "Face Cream",
    href: "#face-cream",
    image: "/images/product3.png",
    description: "Nourishing creams for radiant skin",
  },
  {
    id: 4,
    name: "Cleanser",
    href: "#cleanser",
    image: "/images/product4.png",
    description: "Gentle cleansing for healthy skin",
  },
];

export default function Categories() {
  const handleCategoryClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="categories" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">
            Discover
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight">
            Shop by Category
          </h2>
          <div className="mt-6 w-16 h-px bg-gray-300 mx-auto" />
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <a
              key={category.id}
              href={category.href}
              onClick={(e) => handleCategoryClick(e, category.href)}
              className="group relative h-80 md:h-96 overflow-hidden rounded-lg cursor-pointer bg-[#F5F5F5]"
            >
              {/* Background Image with Blur Effect */}
              <div className="absolute inset-0 transition-all duration-500 group-hover:scale-110 blur-[2px] group-hover:blur-0">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-contain p-8"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <h3 className="text-2xl md:text-3xl font-light text-white mb-2 tracking-wide">
                  {category.name}
                </h3>
                <p className="text-sm text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-[200px]">
                  {category.description}
                </p>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <span className="inline-block px-4 py-2 border border-white/60 text-white text-xs uppercase tracking-wider hover:bg-white hover:text-gray-900 transition-colors">
                    Explore
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

