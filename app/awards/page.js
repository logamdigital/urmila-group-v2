import jsonData from "../data.json";
import Image from "next/image";
import Link from "next/link";

const awards = jsonData.awards;

export default function Page() {
  return (
    <main className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[50vh] sm:h-[55vh] md:h-[60vh] lg:h-[65vh] min-h-[400px] md:min-h-[450px]">
        <Image
          src="/images/slider/3.png"
          fill
          alt="Awards & Recognition"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/90 via-[#1a365d]/80 to-[#1a365d]/60" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-corporate">
            <div className="max-w-2xl">
              <div className="divider-gold mb-3 md:mb-4"></div>
              <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 border border-[#b8860b] text-[#d4af37] text-xs md:text-sm font-medium tracking-wider uppercase mb-3 md:mb-4">
                Our Achievements
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4">Awards & Recognition</h1>
              <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-xl">
                Celebrating our achievements and milestones over the years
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
            <span className="text-[#1a365d] font-medium">Awards & Recognition</span>
          </nav>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-10 sm:py-12 md:py-16 bg-gray-50">
        <div className="container-corporate">
          <div className="max-w-3xl mx-auto text-center">
            <span className="section-subtitle">Our Pride</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a365d] mb-2">Excellence Recognized</h2>
            <div className="divider-gold mx-auto mt-4"></div>
            <p className="text-gray-600 mt-4 md:mt-6 leading-relaxed text-sm sm:text-base">
              Our commitment to quality and innovation has been recognized by various industry bodies
              and organizations. These awards reflect our dedication to excellence and continuous improvement.
            </p>
          </div>
        </div>
      </section>

      {/* Awards Grid */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="container-corporate">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {awards?.map((award, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition-all group"
              >
                <div className="relative aspect-[4/3] bg-gray-50 p-4 sm:p-6">
                  <Image
                    src={award?.image}
                    fill
                    alt={award?.title}
                    className="object-contain p-2 sm:p-4"
                  />
                </div>
                <div className="p-4 sm:p-5 md:p-6 bg-[#1a365d] text-center">
                  <h2 className="text-sm sm:text-base md:text-lg font-bold text-white">
                    {award?.title}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 sm:py-12 md:py-16 bg-[#1a365d]">
        <div className="container-corporate">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#d4af37]">{awards?.length}+</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1 md:mt-2">Awards Won</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#d4af37]">40+</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1 md:mt-2">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#d4af37]">3</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1 md:mt-2">ISO Certifications</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#d4af37]">100%</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1 md:mt-2">Quality Commitment</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Stand Out */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="container-corporate">
          <div className="text-center mb-8 md:mb-12">
            <span className="section-subtitle">What Sets Us Apart</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a365d] mb-2">Our Commitment to Excellence</h2>
            <div className="divider-gold mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <div className="bg-white border border-gray-200 p-5 sm:p-6 md:p-8 text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-[#1a365d] flex items-center justify-center">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#1a365d] mb-2 text-sm sm:text-base">Quality Excellence</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Consistently delivering products that exceed industry standards</p>
            </div>
            <div className="bg-white border border-gray-200 p-5 sm:p-6 md:p-8 text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-[#1a365d] flex items-center justify-center">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#1a365d] mb-2 text-sm sm:text-base">Innovation</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Continuously improving our processes and products</p>
            </div>
            <div className="bg-white border border-gray-200 p-5 sm:p-6 md:p-8 text-center sm:col-span-2 md:col-span-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-[#1a365d] flex items-center justify-center">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#1a365d] mb-2 text-sm sm:text-base">Customer Focus</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Building lasting relationships through exceptional service</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-14 md:py-16 bg-[#1a365d]">
        <div className="container-corporate text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4">Partner with Excellence</h2>
          <p className="text-white/70 mb-6 md:mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Experience the award-winning quality that has made us an industry leader.
          </p>
          <Link href="/contact-us" className="btn-accent inline-flex items-center gap-2 text-sm sm:text-base">
            Contact Us Today
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
