"use client";

import { useState } from "react";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Hydrating Serum",
    tagline: "Hyaluronic Acid + Niacinamide",
    price: 1299,
    image: "/images/product1.png",
    category: "serum",
  },
  {
    id: 2,
    name: "Repair Moisturizer",
    tagline: "Ceramides + Peptides",
    price: 999,
    image: "/images/product2.png",
    category: "moisturizer",
  },
  {
    id: 3,
    name: "Glow Face Cream",
    tagline: "Vitamin C + Alpha Arbutin",
    price: 1499,
    image: "/images/product3.png",
    category: "face-cream",
  },
  {
    id: 4,
    name: "Gentle Cleanser",
    tagline: "Salicylic Acid + Tea Tree",
    price: 599,
    image: "/images/product4.png",
    category: "cleanser",
  },
];

export default function BestSellers() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="best-sellers" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">
            Curated For You
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight">
            Best Sellers
          </h2>
          <div className="mt-6 w-16 h-px bg-gray-300 mx-auto" />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              id={product.category}
              className="group relative bg-[#FAFAFA] rounded-lg overflow-hidden hover-lift cursor-pointer"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F5]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
                {/* Quick Add Overlay */}
                <div
                  className={`absolute inset-0 bg-black/10 flex items-end justify-center pb-6 transition-opacity duration-300 ${
                    hoveredProduct === product.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <button className="px-6 py-2.5 bg-white text-gray-900 text-xs font-medium uppercase tracking-wider hover:bg-gray-100 transition-colors shadow-lg">
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">
                  {product.tagline}
                </p>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-base font-semibold text-gray-800">
                  {formatPrice(product.price)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href="#categories"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#categories")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-block px-8 py-3 border border-gray-900 text-gray-900 text-sm font-medium uppercase tracking-wider hover:bg-gray-900 hover:text-white transition-colors"
          >
            Shop All Products
          </a>
        </div>
      </div>
    </section>
  );
}

