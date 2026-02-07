import Link from "next/link";

export default function GoogleMap() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container-corporate">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="section-subtitle">Find Us</span>
          <h2 className="section-title">Our Locations</h2>
          <div className="divider-gold mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Card */}
          <div className="bg-white border border-gray-200 shadow-sm p-8">
            <h3 className="text-xl font-bold text-[#1a365d] mb-6 pb-4 border-b border-gray-200">
              Head Office
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1a365d] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#1a365d] mb-1">Address</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Dehgam Road, Nr Hanuman Temple, Zarol, Kheda, Gujarat - 387320
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1a365d] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#1a365d] mb-1">Phone</h4>
                  <a href="tel:+919979125958" className="text-gray-600 text-sm hover:text-[#b8860b] transition-colors">
                    +91 99791 25958
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1a365d] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#1a365d] mb-1">Email</h4>
                  <a href="mailto:ppatel@udaywire.com" className="text-gray-600 text-sm hover:text-[#b8860b] transition-colors block">
                    ppatel@udaywire.com
                  </a>
                  <a href="mailto:gautam@udaywire.com" className="text-gray-600 text-sm hover:text-[#b8860b] transition-colors block">
                    gautam@udaywire.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1a365d] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#1a365d] mb-1">Working Hours</h4>
                  <p className="text-gray-600 text-sm">Mon - Sat: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            <Link
              href="/contact-us"
              className="btn-primary w-full text-center mt-8 block"
            >
              Contact Us
            </Link>
          </div>

          {/* Map Card - Spans 2 columns */}
          <div className="lg:col-span-2 bg-white border border-gray-200 overflow-hidden min-h-[400px] lg:min-h-[500px]">
            <iframe
              src="https://www.google.com/maps/d/u/2/embed?mid=1sDwACHCV6tFQHDWYfC9LT4FLMhM_IhM&ehbc=2E312F&noprof=1"
              className="w-full h-full min-h-[400px] lg:min-h-[500px]"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
