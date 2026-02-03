import jsonData from "../data.json";
import Image from "next/image";
import Link from "next/link";

export default function Journey() {
  return (
    <section className="py-20 bg-white">
      <div className="container-corporate">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src="/images/journey.jpeg"
                fill
                alt="Our Journey"
                className="object-cover"
              />
              {/* Gold accent border */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-[#b8860b] -z-10"></div>
            </div>

            {/* Experience badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#1a365d] text-white p-6 shadow-xl">
              <div className="text-4xl font-bold text-[#d4af37]">40+</div>
              <div className="text-sm uppercase tracking-wider mt-1">Years of Excellence</div>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:pl-8">
            <span className="section-subtitle">About Us</span>
            <h2 className="section-title mb-6">Our Journey</h2>
            <div className="divider-gold mb-8"></div>

            <div className="space-y-4">
              {jsonData.ourJourney.map((text, i) => (
                <p key={i} className="text-gray-600 leading-relaxed">
                  {text}
                </p>
              ))}
            </div>

            {/* Features list */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#1a365d]/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#1a365d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#1a365d]">ISO Certified</h4>
                  <p className="text-sm text-gray-500">Quality Assured</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#1a365d]/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#1a365d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#1a365d]">Expert Team</h4>
                  <p className="text-sm text-gray-500">Skilled Workforce</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#1a365d]/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#1a365d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#1a365d]">Modern Facility</h4>
                  <p className="text-sm text-gray-500">Advanced Equipment</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#1a365d]/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#1a365d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#1a365d]">On-Time Delivery</h4>
                  <p className="text-sm text-gray-500">Reliable Service</p>
                </div>
              </div>
            </div>

            <Link
              href="/about-us"
              className="btn-primary inline-flex items-center gap-2 mt-8"
            >
              Learn More About Us
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
