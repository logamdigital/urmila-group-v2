"use client";
import jsonData from "../data.json";
import Image from "next/image";
import Link from "next/link";

const clients = jsonData.clients;

export default function ClientsScroller() {
  return (
    <section className="py-20 bg-white border-y border-gray-200">
      <div className="container-corporate">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <span className="section-subtitle">Trusted By Industry Leaders</span>
            <h2 className="section-title">Our Clients</h2>
            <div className="divider-gold mt-4"></div>
          </div>
          <Link
            href="/our-clients"
            className="btn-secondary inline-flex items-center gap-2"
          >
            View All Clients
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-8 sm:gap-12 mb-10">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl font-bold text-[#1a365d]">100+</span>
            <span className="text-sm sm:text-base text-gray-600 leading-tight">Satisfied<br />Clients</span>
          </div>
          <div className="w-px h-10 bg-gray-300"></div>
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl font-bold text-[#b8860b]">10+</span>
            <span className="text-sm sm:text-base text-gray-600 leading-tight">Major<br />Clients</span>
          </div>
        </div>

        {/* Infinite Scroll Container */}
        <div className="relative">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />

          {/* Scrolling Track */}
          <div className="flex overflow-hidden">
            <div className="flex animate-scroll gap-8">
              {/* First set */}
              {clients?.map((client, i) => (
                <div
                  key={i}
                  className="bg-gray-50 border border-gray-100 p-8 flex items-center justify-center min-w-[200px] h-[120px] shrink-0 hover:border-[#b8860b] transition-colors"
                >
                  <Image
                    src={client?.logo}
                    width={120}
                    height={80}
                    alt={client?.title}
                    className="object-contain max-h-16 transition-all"
                  />
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {clients?.map((client, i) => (
                <div
                  key={`dup-${i}`}
                  className="bg-gray-50 border border-gray-100 p-8 flex items-center justify-center min-w-[200px] h-[120px] shrink-0 hover:border-[#b8860b] transition-colors"
                >
                  <Image
                    src={client?.logo}
                    width={120}
                    height={80}
                    alt={client?.title}
                    className="object-contain max-h-16 transition-all"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
