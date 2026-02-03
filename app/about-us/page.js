import jsonData from "../data.json";
import Image from "next/image";
import Link from "next/link";

const about = jsonData.about;
const vision = jsonData.vision;
const mission = jsonData.mission;

export default function Page() {
  return (
    <main className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[50vh] sm:h-[55vh] md:h-[60vh] lg:h-[65vh] min-h-[400px] md:min-h-[450px]">
        <Image
          src="/images/journey.jpeg"
          fill
          alt="About Us"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/90 via-[#1a365d]/80 to-[#1a365d]/60" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-corporate">
            <div className="max-w-2xl">
              <div className="divider-gold mb-3 md:mb-4"></div>
              <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 border border-[#b8860b] text-[#d4af37] text-xs md:text-sm font-medium tracking-wider uppercase mb-3 md:mb-4">
                Since 1983
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4">About Us</h1>
              <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-xl">
                Building excellence in wire manufacturing and industrial packaging since 1983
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
            <span className="text-[#1a365d] font-medium">About Us</span>
          </nav>
        </div>
      </div>

      {/* Our Story Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="section-subtitle">Our Story</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a365d] mb-3 md:mb-4">Who We Are</h2>
              <div className="divider-gold mb-6 md:mb-8"></div>

              <div className="space-y-3 md:space-y-4">
                {about?.map((item, i) => (
                  <p key={i} className="text-gray-600 text-sm sm:text-base leading-relaxed">{item}</p>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-10 pt-8 md:pt-10 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#b8860b]">40+</div>
                  <p className="text-gray-500 text-xs sm:text-sm mt-1">Years of Excellence</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#b8860b]">6</div>
                  <p className="text-gray-500 text-xs sm:text-sm mt-1">Group Companies</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#b8860b]">100+</div>
                  <p className="text-gray-500 text-xs sm:text-sm mt-1">Clients</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#b8860b]">10+</div>
                  <p className="text-gray-500 text-xs sm:text-sm mt-1">Major Clients</p>
                </div>
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <div className="relative h-[300px] sm:h-[350px] md:h-[400px] lg:h-[500px]">
                <Image
                  src="/images/journey.jpeg"
                  fill
                  alt="Our Story"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-[#1a365d] text-white p-4 md:p-6 shadow-xl">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#d4af37]">Since</div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold">1983</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gray-50">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Vision */}
            <div className="bg-[#1a365d] p-6 sm:p-8 md:p-10 lg:p-12">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#b8860b] flex items-center justify-center mb-4 md:mb-6">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <span className="text-[#d4af37] text-xs sm:text-sm font-medium uppercase tracking-wider">What We See</span>
              <h2 className="text-2xl sm:text-2xl md:text-3xl font-bold text-white mt-2 mb-3 md:mb-4">Our Vision</h2>
              <p className="text-white/80 leading-relaxed text-sm sm:text-base md:text-lg">{vision}</p>
            </div>

            {/* Mission */}
            <div className="bg-white p-6 sm:p-8 md:p-10 lg:p-12 border border-gray-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#1a365d] flex items-center justify-center mb-4 md:mb-6">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-[#b8860b] text-xs sm:text-sm font-medium uppercase tracking-wider">What We Aim For</span>
              <h2 className="text-2xl sm:text-2xl md:text-3xl font-bold text-[#1a365d] mt-2 mb-3 md:mb-4">Our Mission</h2>
              <ul className="space-y-2 md:space-y-3">
                {mission?.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 md:gap-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-[#b8860b]/10 text-[#b8860b] flex items-center justify-center text-xs sm:text-sm font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-gray-600 text-sm sm:text-base">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="container-corporate">
          <div className="text-center mb-8 md:mb-12">
            <span className="section-subtitle">Quality Assurance</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a365d] mb-2">Our Certifications</h2>
            <div className="divider-gold mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {jsonData.certificates?.map((cert, i) => (
              <div key={i} className="bg-white border border-gray-200 p-6 md:p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 md:mb-4 relative">
                  <Image
                    src={cert.image}
                    fill
                    alt={cert.title}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#1a365d]">{cert.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-14 md:py-16 bg-[#1a365d]">
        <div className="container-corporate text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4">Want to Know More?</h2>
          <p className="text-white/70 mb-6 md:mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Get in touch with us to learn more about our products and services.
          </p>
          <Link href="/contact-us" className="btn-accent inline-flex items-center gap-2 text-sm sm:text-base">
            Contact Us
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
