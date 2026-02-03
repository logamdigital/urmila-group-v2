import jsonData from "../data.json";

export default function Mission() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="container-corporate">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <span className="section-subtitle">What Drives Us</span>
          <h2 className="section-title">Our Vision & Mission</h2>
          <div className="divider-gold mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Vision Card */}
          <div className="bg-[#1a365d] p-5 sm:p-8 lg:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#b8860b]/10 transform rotate-45 translate-x-16 -translate-y-16"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-[#b8860b] flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-white/80 leading-relaxed text-lg">
                {jsonData.vision}
              </p>
            </div>
          </div>

          {/* Mission Card */}
          <div className="bg-white p-5 sm:p-8 lg:p-10 border border-gray-200 shadow-sm">
            <div className="w-16 h-16 bg-[#1a365d] flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-[#1a365d] mb-4">Our Mission</h3>
            <ul className="space-y-3">
              {jsonData.mission?.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-[#b8860b]/10 text-[#b8860b] flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-gray-600">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quality Certifications */}
        <div className="mt-8 sm:mt-12 bg-white border border-gray-200 p-5 sm:p-8">
          <div className="text-center md:text-left mb-4 sm:mb-0">
            <h3 className="text-lg sm:text-xl font-bold text-[#1a365d] mb-1 sm:mb-2">Quality Certifications</h3>
            <p className="text-sm sm:text-base text-gray-600">We are committed to maintaining the highest standards of quality and safety.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-4 sm:mt-6">
            <div className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-0 bg-gray-50 sm:bg-transparent p-3 sm:p-0 rounded sm:rounded-none">
              <div className="text-sm sm:text-lg font-bold text-[#b8860b]">ISO 9001:2015</div>
              <div className="text-xs text-gray-500">Quality Management</div>
            </div>
            <div className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-0 bg-gray-50 sm:bg-transparent p-3 sm:p-0 rounded sm:rounded-none sm:border-x sm:border-gray-200">
              <div className="text-sm sm:text-lg font-bold text-[#b8860b]">ISO 14001:2015</div>
              <div className="text-xs text-gray-500">Environmental</div>
            </div>
            <div className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-0 bg-gray-50 sm:bg-transparent p-3 sm:p-0 rounded sm:rounded-none">
              <div className="text-sm sm:text-lg font-bold text-[#b8860b]">ISO 45001:2018</div>
              <div className="text-xs text-gray-500">Health & Safety</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
