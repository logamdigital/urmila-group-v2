import jsonData from "../data.json";

const coreValues = jsonData?.coreValues;

const valueDescriptions = {
  "Quality": "Delivering products that meet the highest international standards and specifications.",
  "Trust": "Building lasting relationships through reliability, transparency, and commitment.",
  "Innovation": "Continuously improving our processes and products to meet evolving market needs."
};

const valueIcons = {
  "Quality": (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  ),
  "Trust": (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  "Innovation": (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  )
};

export default function CoreValues() {
  return (
    <section className="py-20 bg-white">
      <div className="container-corporate">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="section-subtitle">What Defines Us</span>
          <h2 className="section-title">Our Core Values</h2>
          <div className="divider-gold mx-auto mt-4"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            The principles that guide everything we do and shape our commitment to excellence
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues?.map((coreValue, i) => (
            <div
              key={i}
              className="text-center group"
            >
              {/* Icon Circle */}
              <div className="w-24 h-24 mx-auto mb-6 relative">
                <div className="absolute inset-0 bg-[#1a365d] transform rotate-45 group-hover:rotate-0 transition-transform duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  {valueIcons[coreValue.title]}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-[#1a365d] mb-3">
                {coreValue.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {valueDescriptions[coreValue.title] || "Core value that defines our commitment to excellence."}
              </p>

              {/* Gold underline */}
              <div className="w-12 h-0.5 bg-[#b8860b] mx-auto mt-4 group-hover:w-20 transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
