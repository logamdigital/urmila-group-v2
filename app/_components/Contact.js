import jsonData from "../data.json";
import Link from "next/link";
import Form from "./Form";
import Image from "next/image";

const contact = jsonData?.contact;

export default function Contact() {
  return (
    <main className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[50vh] sm:h-[55vh] md:h-[60vh] lg:h-[65vh] min-h-[400px] md:min-h-[450px]">
        <Image
          src="/images/slider/2.png"
          fill
          alt="Contact Us"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/90 via-[#1a365d]/80 to-[#1a365d]/60" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-corporate">
            <div className="max-w-2xl">
              <div className="divider-gold mb-3 md:mb-4"></div>
              <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 border border-[#b8860b] text-[#d4af37] text-xs md:text-sm font-medium tracking-wider uppercase mb-3 md:mb-4">
                Get In Touch
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4">Contact Us</h1>
              <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-xl">
                Get in touch with us for any inquiries or quotations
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
            <span className="text-[#1a365d] font-medium">Contact Us</span>
          </nav>
        </div>
      </div>

      {/* Contact Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <span className="section-subtitle">Get in Touch</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a365d] mb-3 md:mb-4">Contact Information</h2>
              <div className="divider-gold mb-6 md:mb-8"></div>
              <p className="text-gray-600 mb-6 md:mb-8 text-sm sm:text-base">
                We would be happy to connect with you and discuss your requirements.
              </p>

              {/* Contact Cards */}
              <div className="space-y-4 md:space-y-6">
                <div className="bg-gray-50 border border-gray-200 p-4 sm:p-5 md:p-6">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#1a365d] flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1a365d] mb-1 text-sm sm:text-base">Call Us</h3>
                      <a href="tel:+919979125958" className="text-gray-600 hover:text-[#b8860b] transition-colors text-sm sm:text-base">
                        +91 99791 25958
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 p-4 sm:p-5 md:p-6">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#1a365d] flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1a365d] mb-1 text-sm sm:text-base">Email Us</h3>
                      <a href="mailto:ppatel@udaywire.com" className="text-gray-600 hover:text-[#b8860b] transition-colors text-sm sm:text-base break-all block">
                        ppatel@udaywire.com
                      </a>
                      <a href="mailto:gautam@udaywire.com" className="text-gray-600 hover:text-[#b8860b] transition-colors text-sm sm:text-base break-all block">
                        gautam@udaywire.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 p-4 sm:p-5 md:p-6">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#1a365d] flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1a365d] mb-1 text-sm sm:text-base">Location</h3>
                      <p className="text-gray-600 text-xs sm:text-sm">
                        Dehgam Road, Nr Hanuman Temple, Zarol, Kheda, Gujarat - 387320
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 p-4 sm:p-5 md:p-6">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#1a365d] flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1a365d] mb-1 text-sm sm:text-base">Working Hours</h3>
                      <p className="text-gray-600 text-xs sm:text-sm">Mon - Sat: 9:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-gray-50 border border-gray-200 p-5 sm:p-6 md:p-8 lg:p-10">
                <span className="section-subtitle">Send Enquiry</span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#1a365d] mb-2">Send us a Message</h2>
                <p className="text-gray-600 mb-6 md:mb-8 text-sm sm:text-base">
                  Fill out the form below and we will get back to you shortly.
                </p>
                <Form />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="pb-12 sm:pb-16 md:pb-20">
        <div className="container-corporate">
          <div className="bg-white border border-gray-200 overflow-hidden">
            <iframe
              src="https://www.google.com/maps/d/u/2/embed?mid=1sDwACHCV6tFQHDWYfC9LT4FLMhM_IhM&ehbc=2E312F&noprof=1"
              width="100%"
              height="350"
              className="sm:h-[400px] md:h-[450px]"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
