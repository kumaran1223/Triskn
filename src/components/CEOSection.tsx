"use client";

import { useState } from "react";
import Image from "next/image";

export default function CEOSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">
            Our Story
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight">
            Meet the Founder
          </h2>
          <div className="mt-6 w-16 h-px bg-gray-300 mx-auto" />
        </div>

        {/* CEO Content - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* CEO Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="/images/ceo.jpg"
                alt="TRISKN Founder"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#E8E4E0] rounded-lg -z-10" />
          </div>

          {/* CEO Note */}
          <div className="lg:pl-8">
            <div className="relative">
              {/* Quote mark */}
              <div className="absolute -top-8 -left-4 text-8xl text-gray-200 font-serif leading-none">
                &ldquo;
              </div>

              {/* CEO Note Image */}
              <div className="relative z-10">
                <Image
                  src="/images/ceo-note.png"
                  alt="CEO Note"
                  width={500}
                  height={400}
                  className="w-full h-auto rounded-lg shadow-sm"
                />
              </div>

              {/* Signature */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-lg font-medium text-gray-900">Founder & CEO</p>
                <p className="text-sm text-gray-500 mt-1">TRISKN Skincare</p>
              </div>
            </div>
          </div>
        </div>

        {/* CEO Video Section */}
        <div className="relative max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-xl md:text-2xl font-light text-gray-900">
              A Message From Our Founder
            </h3>
          </div>

          <div
            className="relative aspect-video rounded-lg overflow-hidden bg-gray-900 cursor-pointer group"
            onClick={() => setIsVideoPlaying(true)}
          >
            {!isVideoPlaying ? (
              <>
                {/* Video Thumbnail */}
                <Image
                  src="/images/ceo.jpg"
                  alt="CEO Introduction Video"
                  fill
                  className="object-cover opacity-80 transition-transform duration-300 group-hover:scale-105"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <svg
                      className="w-6 h-6 md:w-8 md:h-8 text-gray-900 ml-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                </div>
              </>
            ) : (
              <video
                src="/videos/ceo-intro.mp4"
                controls
                autoPlay
                className="w-full h-full object-cover"
              >
                Your browser does not support the video tag.
              </video>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

