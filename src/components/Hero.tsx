"use client";

import { useState, useEffect } from "react";

const heroSlides = [
  {
    id: 1,
    gradient: "from-[#E8E4E0] via-[#F5F5F5] to-[#E8F4F8]",
    accent: "Clinical Precision",
  },
  {
    id: 2,
    gradient: "from-[#F5F5F5] via-[#E8F5E9] to-[#E8E4E0]",
    accent: "Pure Ingredients",
  },
  {
    id: 3,
    gradient: "from-[#E8F4F8] via-[#E8E4E0] to-[#F5F5F5]",
    accent: "Visible Results",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="shop" className="relative w-full h-screen min-h-[600px] max-h-[900px] overflow-hidden">
      {/* Background Slides */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 bg-gradient-to-br ${slide.gradient} ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Decorative elements */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/30 rounded-full blur-3xl" />
            <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-gray-200/40 rounded-full blur-3xl" />
          </div>
        ))}
      </div>

      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/20" />

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <div className="max-w-3xl animate-fade-in-up">
          <p className="text-gray-600 text-sm md:text-base uppercase tracking-[0.3em] mb-4 font-light">
            Science-Backed Skincare
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-6 tracking-tight">
            Clinically Designed.
            <br />
            <span className="font-medium">Dermatologically Trusted.</span>
          </h1>
          <a
            href="#best-sellers"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#best-sellers")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-block mt-6 px-8 py-3 bg-gray-900 text-white text-sm font-medium uppercase tracking-wider hover:bg-gray-800 transition-colors"
          >
            Explore Collection
          </a>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-gray-900 w-8"
                : "bg-gray-400 hover:bg-gray-600"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Instagram Link */}
      <a
        href="https://www.instagram.com/thetriskn"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-8 right-8 flex items-center space-x-2 text-gray-600 hover:text-gray-900 text-sm transition-colors"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
        <span className="hidden sm:inline">@thetriskn</span>
      </a>
    </section>
  );
}

