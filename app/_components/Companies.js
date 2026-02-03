import jsonData from "../data.json";
import Link from "next/link";
import Image from "next/image";

const companies = jsonData?.companies;

export default function Companies() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container-corporate">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <span className="section-subtitle">Our Network</span>
            <h2 className="section-title">Group of Companies</h2>
            <div className="divider-gold mt-4"></div>
            <p className="text-gray-600 mt-4 max-w-xl">
              Six specialized manufacturing units working together to fulfill all your industrial needs with excellence.
            </p>
          </div>
          <Link
            href="/companies"
            className="btn-secondary inline-flex items-center gap-2"
          >
            View All Companies
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies?.map((company, i) => (
            <Link
              key={i}
              href={`/${company?.path}/${company?.id}`}
              className="group bg-white border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={company?.bgImage}
                  fill
                  alt={company.title}
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#1a365d]/60 group-hover:bg-[#1a365d]/40 transition-colors" />
                <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#b8860b] transition-colors">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7m10 0v10" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1a365d] mb-2 group-hover:text-[#b8860b] transition-colors">
                  {company.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {company.products}
                </p>
                <div className="flex items-center text-sm text-[#b8860b] font-medium">
                  Learn More
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
