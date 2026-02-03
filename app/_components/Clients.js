"use client";
import jsonData from "../data.json";
import Image from "next/image";
import Link from "next/link";

const clients = jsonData.clients;

export default function Clients() {
  return (
    <main className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[50vh] sm:h-[55vh] md:h-[60vh] lg:h-[65vh] min-h-[400px] md:min-h-[450px]">
        <Image
          src="/images/slider/1.png"
          fill
          alt="Our Clients"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/90 via-[#1a365d]/80 to-[#1a365d]/60" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-corporate">
            <div className="max-w-2xl">
              <div className="divider-gold mb-3 md:mb-4"></div>
              <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 border border-[#b8860b] text-[#d4af37] text-xs md:text-sm font-medium tracking-wider uppercase mb-3 md:mb-4">
                Our Partners
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4">Our Clients</h1>
              <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-xl">
                Trusted by leading brands and companies across industries
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container-corporate py-3 md:py-4">
          <nav className="flex items-center gap-2 text-xs sm:text-sm">
            <Link href="/" className="text-gray-500 hover:text-[#1a365d]">Home</Link>
            <span className="text-gray-400">/</span>
            <span className="text-[#1a365d] font-medium">Our Clients</span>
          </nav>
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-10 sm:py-12 md:py-16 bg-[#1a365d]">
        <div className="container-corporate">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#d4af37]">100+</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1 md:mt-2">Satisfied Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#d4af37]">10+</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1 md:mt-2">Major Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#d4af37]">40+</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1 md:mt-2">Years of Trust</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#d4af37]">100%</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1 md:mt-2">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Grid */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="container-corporate">
          <div className="text-center mb-10 md:mb-16">
            <span className="section-subtitle">Trusted By Industry Leaders</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a365d] mb-2">Our Valued Partners</h2>
            <div className="divider-gold mx-auto mt-4"></div>
            <p className="text-gray-600 mt-4 md:mt-6 max-w-2xl mx-auto text-sm sm:text-base">
              We take pride in building long-lasting relationships with our partners across various industries.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {clients?.map((client, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 p-4 sm:p-6 md:p-8 flex items-center justify-center h-28 sm:h-32 md:h-40 hover:border-[#b8860b] hover:shadow-lg transition-all group"
              >
                <Image
                  src={client?.logo}
                  width={140}
                  height={80}
                  alt={client?.title}
                  className="object-contain max-h-16 sm:max-h-20 transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infinite Scroll */}
      <section className="py-10 sm:py-12 md:py-16 bg-gray-50 border-y border-gray-200 overflow-hidden">
        <div className="container-corporate">
          <div className="text-center mb-8 md:mb-12">
            <h3 className="text-lg sm:text-xl font-bold text-[#1a365d]">Our Growing Network</h3>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-r from-gray-50 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-l from-gray-50 to-transparent z-10" />

          <div className="flex overflow-hidden">
            <div className="flex animate-scroll gap-4 sm:gap-6 md:gap-8">
              {clients?.map((client, i) => (
                <div
                  key={i}
                  className="bg-white border border-gray-200 p-4 sm:p-6 flex items-center justify-center min-w-[140px] sm:min-w-[160px] md:min-w-[180px] h-[80px] sm:h-[90px] md:h-[100px] shrink-0"
                >
                  <Image
                    src={client?.logo}
                    width={120}
                    height={60}
                    alt={client?.title}
                    className="object-contain max-h-10 sm:max-h-12 md:max-h-14"
                  />
                </div>
              ))}
              {clients?.map((client, i) => (
                <div
                  key={`dup-${i}`}
                  className="bg-white border border-gray-200 p-4 sm:p-6 flex items-center justify-center min-w-[140px] sm:min-w-[160px] md:min-w-[180px] h-[80px] sm:h-[90px] md:h-[100px] shrink-0"
                >
                  <Image
                    src={client?.logo}
                    width={120}
                    height={60}
                    alt={client?.title}
                    className="object-contain max-h-10 sm:max-h-12 md:max-h-14"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-14 md:py-16 bg-[#1a365d]">
        <div className="container-corporate">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Want to Become a Partner?</h2>
              <p className="text-white/70 text-sm sm:text-base">Join our growing network of satisfied clients</p>
            </div>
            <Link href="/contact-us" className="btn-accent inline-flex items-center gap-2 text-sm sm:text-base">
              Contact Us
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
