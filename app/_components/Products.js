"use client";
import jsonData from "../data.json";
import Link from "next/link";
import Image from "next/image";

const products = jsonData?.products;

export default function Products() {
  return (
    <main className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[50vh] sm:h-[55vh] md:h-[60vh] lg:h-[65vh] min-h-[400px] md:min-h-[450px]">
        <Image
          src="/images/slider/3.png"
          fill
          alt="Our Products"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/90 via-[#1a365d]/80 to-[#1a365d]/60" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-corporate">
            <div className="max-w-2xl">
              <div className="divider-gold mb-3 md:mb-4"></div>
              <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 border border-[#b8860b] text-[#d4af37] text-xs md:text-sm font-medium tracking-wider uppercase mb-3 md:mb-4">
                Quality Products
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4">Our Products</h1>
              <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-xl">
                Premium quality wire products and industrial packaging solutions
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
            <span className="text-[#1a365d] font-medium">Products</span>
          </nav>
        </div>
      </div>

      {/* Products Categories */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="container-corporate">
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-16">
            <span className="section-subtitle">What We Offer</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a365d] mb-2">Product Categories</h2>
            <div className="divider-gold mx-auto mt-4"></div>
            <p className="text-gray-600 mt-4 md:mt-6 max-w-2xl mx-auto text-sm sm:text-base">
              Explore our wide range of industrial products designed to meet the highest quality standards
            </p>
          </div>

          {/* Main Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-12 md:mb-16">
            {products?.map((product, i) => (
              <Link
                key={i}
                href={`${product?.path}/${product?.id}`}
                className="group bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                  <Image
                    src={product?.bgImage}
                    fill
                    alt={product.title}
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#1a365d]/60 group-hover:bg-[#1a365d]/40 transition-colors" />
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#b8860b] flex items-center justify-center">
                      <span className="text-white font-bold text-sm sm:text-base">{product.subProducts?.length}</span>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{product.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6">
                  <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
                    {product.description?.[0]}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm text-gray-500">
                      {product.subProducts?.length} Products
                    </span>
                    <div className="flex items-center text-[#b8860b] font-medium text-xs sm:text-sm group-hover:gap-2 transition-all">
                      View All
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* All Products Quick Access */}
          <div className="bg-gray-50 border border-gray-200 p-4 sm:p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 md:mb-8 gap-2">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#1a365d]">Quick Access</h3>
                <p className="text-gray-500 text-xs sm:text-sm mt-1">Browse all products directly</p>
              </div>
              <span className="text-[#b8860b] font-medium text-sm">
                {products?.flatMap((p) => p.subProducts).length} Products
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {products?.flatMap((product) =>
                product.subProducts?.map((subProduct, i) => (
                  <Link
                    key={`${product.id}-${i}`}
                    href={`${subProduct?.path}/${subProduct?.id}`}
                    className="bg-white border border-gray-200 overflow-hidden hover:border-[#b8860b] hover:shadow-md transition-all group"
                  >
                    <div className="relative h-32 sm:h-36 overflow-hidden">
                      <Image
                        src={subProduct?.bgImage}
                        fill
                        alt={subProduct?.title}
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-[#1a365d]/40 group-hover:bg-[#1a365d]/20 transition-colors" />
                    </div>
                    <div className="p-3 sm:p-4">
                      <span className="text-[10px] sm:text-xs text-[#b8860b] uppercase tracking-wider font-medium">
                        {product.title}
                      </span>
                      <h4 className="text-[#1a365d] font-semibold mt-1 group-hover:text-[#b8860b] transition-colors text-sm sm:text-base">
                        {subProduct.title}
                      </h4>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-14 md:py-16 bg-[#1a365d]">
        <div className="container-corporate text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4">Need Custom Solutions?</h2>
          <p className="text-white/70 mb-6 md:mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Contact us for customized products tailored to your specific requirements.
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
