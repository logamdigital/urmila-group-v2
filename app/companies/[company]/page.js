import jsonData from "../../data.json";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const companies = jsonData?.companies;
const products = jsonData?.products;

export default function Page({ params }) {
  const company = companies?.find((item) => item.id == params.company);
  if (!company) return notFound();

  let productsAvailable = products?.map((item) => {
    const productsArr = item?.subProducts?.filter((item) =>
      company?.productIds?.includes(item?.id)
    );
    return productsArr;
  });

  productsAvailable = productsAvailable?.flat(1);

  return (
    <main className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src={company?.bgImage}
          fill
          alt={company?.title}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/90 via-[#1a365d]/70 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-corporate">
            <div className="max-w-2xl">
              <div className="divider-gold mb-4"></div>
              <span className="inline-block px-4 py-1 border border-[#b8860b] text-[#d4af37] text-sm font-medium tracking-wider uppercase mb-4">
                Urmila Group Company
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {company?.title}
              </h1>
              <div className="flex items-center gap-6 mt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#d4af37]">{productsAvailable?.length}</div>
                  <div className="text-white/70 text-sm">Products</div>
                </div>
                <div className="w-px h-12 bg-white/20"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#d4af37]">ISO</div>
                  <div className="text-white/70 text-sm">Certified</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container-corporate py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-[#1a365d]">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/companies" className="text-gray-500 hover:text-[#1a365d]">Companies</Link>
            <span className="text-gray-400">/</span>
            <span className="text-[#1a365d] font-medium">{company?.title}</span>
          </nav>
        </div>
      </div>

      {/* Company Info Section */}
      <section className="py-16">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Image */}
            <div className="relative">
              <div className="relative aspect-[4/3] border border-gray-200">
                <Image
                  src={company?.bgImage}
                  fill
                  alt={company?.title}
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#b8860b] -z-10"></div>
            </div>

            {/* Content */}
            <div>
              <span className="section-subtitle">About the Company</span>
              <h2 className="section-title mb-4">{company?.title}</h2>
              <div className="divider-gold mb-8"></div>

              <div className="space-y-4">
                {company?.description?.map((desc, i) => (
                  <div key={i} className="bg-gray-50 border border-gray-200 p-4">
                    <span className="font-bold text-[#1a365d]">{desc.title}:</span>
                    <span className="text-gray-600 ml-2">{desc.data}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link href="/contact-us" className="btn-primary inline-flex items-center gap-2">
                  Contact Us
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      {productsAvailable?.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container-corporate">
            <div className="text-center mb-12">
              <span className="section-subtitle">Browse</span>
              <h2 className="section-title">Products We Offer</h2>
              <div className="divider-gold mx-auto mt-4"></div>
              <p className="text-gray-600 mt-6">
                We fulfill your requirements with a wide range of quality products
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {productsAvailable?.map((subProduct, i) => (
                <Link
                  key={i}
                  href={`${subProduct?.path}/${subProduct?.id}`}
                  className="group bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={subProduct?.bgImage}
                      fill
                      alt={subProduct?.title}
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[#1a365d]/50 group-hover:bg-[#1a365d]/30 transition-colors" />
                    <div className="absolute top-4 right-4">
                      <div className="w-10 h-10 bg-[#b8860b] flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7m10 0v10" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#1a365d] mb-3 group-hover:text-[#b8860b] transition-colors">
                      {subProduct?.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                      {subProduct?.description?.[0]}
                    </p>
                    <div className="flex items-center text-[#b8860b] font-medium text-sm">
                      View Details
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quality Assurance */}
      <section className="py-10 sm:py-12 md:py-16">
        <div className="container-corporate">
          <div className="bg-[#1a365d] p-5 sm:p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
              <div className="text-center md:text-left">
                <span className="text-[#d4af37] text-sm font-medium uppercase tracking-wider">Quality Assurance</span>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mt-2 mb-3 sm:mb-4">ISO Certified Manufacturing</h3>
                <p className="text-white/70 mb-4 sm:mb-6 text-sm sm:text-base">
                  All our products are manufactured under strict quality control measures and are ISO certified for your peace of mind.
                </p>
                <Link href="/certificates" className="btn-accent inline-flex items-center gap-2 text-sm sm:text-base">
                  View Certifications
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div className="bg-white/10 p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-2xl font-bold text-[#d4af37]">ISO</div>
                  <div className="text-white/70 text-xs sm:text-sm mt-1">9001:2015</div>
                </div>
                <div className="bg-white/10 p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-2xl font-bold text-[#d4af37]">ISO</div>
                  <div className="text-white/70 text-xs sm:text-sm mt-1">14001:2015</div>
                </div>
                <div className="bg-white/10 p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-2xl font-bold text-[#d4af37]">ISO</div>
                  <div className="text-white/70 text-xs sm:text-sm mt-1">45001:2018</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container-corporate">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold text-[#1a365d] mb-2">Need More Information?</h2>
              <p className="text-gray-600">Contact us for detailed specifications and pricing.</p>
            </div>
            <div className="flex gap-4">
              <Link href="/contact-us" className="btn-primary inline-flex items-center gap-2">
                Get a Quote
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a href="tel:+919979125958" className="px-6 py-3 bg-transparent text-[#1a365d] font-medium border-2 border-[#1a365d] hover:bg-[#1a365d] hover:text-white transition-colors duration-200">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
