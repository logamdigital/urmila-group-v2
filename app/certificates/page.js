import jsonData from "../data.json";
import Image from "next/image";
import Link from "next/link";

const certificates = jsonData.certificates;

export default function Page() {
  return (
    <main className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[50vh] sm:h-[55vh] md:h-[60vh] lg:h-[65vh] min-h-[400px] md:min-h-[450px]">
        <Image
          src="/images/slider/4.png"
          fill
          alt="Certifications"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/90 via-[#1a365d]/80 to-[#1a365d]/60" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-corporate">
            <div className="max-w-2xl">
              <div className="divider-gold mb-3 md:mb-4"></div>
              <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 border border-[#b8860b] text-[#d4af37] text-xs md:text-sm font-medium tracking-wider uppercase mb-3 md:mb-4">
                Quality Assured
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4">Certifications</h1>
              <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-xl">
                Quality certifications that prove our commitment to excellence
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
            <span className="text-[#1a365d] font-medium">Certifications</span>
          </nav>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-10 sm:py-12 md:py-16 bg-gray-50">
        <div className="container-corporate">
          <div className="max-w-3xl mx-auto text-center">
            <span className="section-subtitle">Quality Assurance</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a365d] mb-2">ISO Certified Company</h2>
            <div className="divider-gold mx-auto mt-4"></div>
            <p className="text-gray-600 mt-4 md:mt-6 leading-relaxed text-sm sm:text-base">
              We are an ISO 9001:2015, ISO 14001:2015, ISO 45001:2018 certified company issued by TNV Certification Pvt. Ltd.
              Our company believes in providing quality-on-time.
            </p>
          </div>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="container-corporate">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {certificates?.map((certificate, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition-all group"
              >
                <div className="relative aspect-[3/4] bg-gray-50 p-4 sm:p-6 md:p-8">
                  <Image
                    src={certificate?.image}
                    fill
                    alt={certificate?.title}
                    className="object-contain p-2 sm:p-4"
                  />
                </div>
                <div className="p-4 sm:p-5 md:p-6 bg-[#1a365d] text-center">
                  <h2 className="text-sm sm:text-base md:text-lg font-bold text-white">
                    {certificate?.title}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="container-corporate">
          <div className="text-center mb-8 md:mb-12">
            <span className="section-subtitle">Why ISO Certification Matters</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a365d] mb-2">Our Commitment to Quality</h2>
            <div className="divider-gold mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white border border-gray-200 p-5 sm:p-6 text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-[#1a365d] flex items-center justify-center">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#1a365d] mb-2 text-sm sm:text-base">Quality Management</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Consistent quality in all our products and processes</p>
            </div>
            <div className="bg-white border border-gray-200 p-5 sm:p-6 text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-[#1a365d] flex items-center justify-center">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                </svg>
              </div>
              <h3 className="font-bold text-[#1a365d] mb-2 text-sm sm:text-base">Environmental Care</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Committed to sustainable manufacturing practices</p>
            </div>
            <div className="bg-white border border-gray-200 p-5 sm:p-6 text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-[#1a365d] flex items-center justify-center">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#1a365d] mb-2 text-sm sm:text-base">Safety First</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Ensuring workplace health and safety standards</p>
            </div>
            <div className="bg-white border border-gray-200 p-5 sm:p-6 text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-[#1a365d] flex items-center justify-center">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#1a365d] mb-2 text-sm sm:text-base">Continuous Improvement</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Always striving to enhance our processes</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-14 md:py-16 bg-[#1a365d]">
        <div className="container-corporate text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4">Quality You Can Trust</h2>
          <p className="text-white/70 mb-6 md:mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Experience the quality difference with our ISO certified products and services.
          </p>
          <Link href="/contact-us" className="btn-accent inline-flex items-center gap-2 text-sm sm:text-base">
            Get a Quote
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
