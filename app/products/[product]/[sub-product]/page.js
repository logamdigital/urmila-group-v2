"use client";
import jsonData from "../../../data.json";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import FormModel from "@/app/_components/FormModel";
import { useState } from "react";

const products = jsonData?.products;

export default function Page({ params }) {
  const [isFormActive, setIsFormActive] = useState("hidden");
  const product = products?.find((item) => item.id == params.product);
  const subProduct = product?.subProducts?.find(
    (item) => item.id == params["sub-product"]
  );
  if (!product || !subProduct) return notFound();

  return (
    <main className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src={subProduct?.bgImage}
          fill
          alt={subProduct?.title}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/90 via-[#1a365d]/70 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-corporate">
            <div className="max-w-2xl">
              <div className="divider-gold mb-4"></div>
              <span className="inline-block px-4 py-1 border border-[#b8860b] text-[#d4af37] text-sm font-medium tracking-wider uppercase mb-4">
                {product?.title}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                {subProduct?.title}
              </h1>
              <button
                onClick={() => setIsFormActive("fixed")}
                className="btn-accent inline-flex items-center gap-2"
              >
                Send Enquiry
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container-corporate py-4">
          <nav className="flex items-center gap-2 text-sm flex-wrap">
            <Link href="/" className="text-gray-500 hover:text-[#1a365d]">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/products" className="text-gray-500 hover:text-[#1a365d]">Products</Link>
            <span className="text-gray-400">/</span>
            <Link href={`/products/${product?.id}`} className="text-gray-500 hover:text-[#1a365d]">
              {product?.title}
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-[#1a365d] font-medium">{subProduct?.title}</span>
          </nav>
        </div>
      </div>

      {/* Product Description */}
      <section className="py-16">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <span className="section-subtitle">Product Overview</span>
              <h2 className="section-title mb-4">About {subProduct?.title}</h2>
              <div className="divider-gold mb-8"></div>

              <div className="space-y-4 mb-8">
                {subProduct?.description?.map((desc, i) => (
                  <p key={i} className="text-gray-600 leading-relaxed">
                    {desc}
                  </p>
                ))}
              </div>

              {/* Product Data Sections */}
              {subProduct?.data && subProduct?.data?.length > 0 && (
                <div className="space-y-10">
                  {subProduct?.data?.map((data, i) => (
                    <div key={i} className="bg-gray-50 border border-gray-200 p-8">
                      <h3 className="text-xl font-bold text-[#1a365d] mb-4 pb-4 border-b border-gray-200">
                        {data?.title}
                      </h3>
                      <div
                        className="prose prose-slate max-w-none
                          prose-table:w-full prose-table:border-collapse
                          prose-th:bg-[#1a365d] prose-th:text-white prose-th:p-3 prose-th:text-left prose-th:border prose-th:border-gray-300
                          prose-td:p-3 prose-td:border prose-td:border-gray-300 prose-td:bg-white
                          prose-ul:list-none prose-ul:pl-0 prose-li:text-gray-600 prose-li:mb-2
                          prose-strong:text-[#1a365d]"
                        dangerouslySetInnerHTML={{ __html: data?.description }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Enquiry Box */}
              <div className="bg-[#1a365d] p-8 mb-8 sticky top-24">
                <h3 className="text-xl font-bold text-white mb-4">Interested in this product?</h3>
                <p className="text-white/70 text-sm mb-6">
                  Contact us for detailed specifications, pricing, and availability.
                </p>
                <button
                  onClick={() => setIsFormActive("fixed")}
                  className="btn-accent w-full justify-center"
                >
                  Send Enquiry
                </button>
                <div className="mt-6 pt-6 border-t border-white/20">
                  <a href="tel:+919979125958" className="flex items-center gap-3 text-white/70 hover:text-[#d4af37] transition-colors mb-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>+91 99791 25958</span>
                  </a>
                  <a href="mailto:ppatel@udaywire.com" className="flex items-center gap-3 text-white/70 hover:text-[#d4af37] transition-colors mb-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>ppatel@udaywire.com</span>
                  </a>
                  <a href="mailto:gautam@udaywire.com" className="flex items-center gap-3 text-white/70 hover:text-[#d4af37] transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>gautam@udaywire.com</span>
                  </a>
                </div>
              </div>

              {/* Quality Assurance */}
              <div className="bg-gray-50 border border-gray-200 p-4 sm:p-6">
                <h4 className="font-bold text-[#1a365d] mb-3 sm:mb-4 text-sm sm:text-base">Quality Assurance</h4>
                <ul className="space-y-2 sm:space-y-3">
                  <li className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#b8860b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    ISO 9001:2015 Certified
                  </li>
                  <li className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#b8860b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Premium Quality Materials
                  </li>
                  <li className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#b8860b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    International Standards
                  </li>
                  <li className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#b8860b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Customization Available
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {product?.subProducts?.length > 1 && (
        <section className="py-16 bg-gray-50">
          <div className="container-corporate">
            <div className="text-center mb-12">
              <span className="section-subtitle">Related Products</span>
              <h2 className="section-title">Other {product?.title}</h2>
              <div className="divider-gold mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {product?.subProducts
                ?.filter((item) => item.id !== subProduct?.id)
                ?.slice(0, 4)
                ?.map((item, i) => (
                  <Link
                    key={i}
                    href={`${item?.path}/${item?.id}`}
                    className="group bg-white border border-gray-200 overflow-hidden hover:shadow-lg transition-all"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={item?.bgImage}
                        fill
                        alt={item?.title}
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-[#1a365d]/50 group-hover:bg-[#1a365d]/30 transition-colors" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-[#1a365d] text-sm group-hover:text-[#b8860b] transition-colors">
                        {item?.title}
                      </h3>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      )}

      <FormModel
        isFormActive={isFormActive}
        setIsFormActive={setIsFormActive}
      />
    </main>
  );
}
