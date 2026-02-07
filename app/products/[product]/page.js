import jsonData from "../../data.json";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const products = jsonData?.products;

export default function Page({ params }) {
  const product = products?.find((item) => item.id == params.product);
  if (!product) return notFound();

  return (
    <main className="bg-white">
      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src={product?.bgImage}
          fill
          alt={product?.title}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/90 via-[#1a365d]/70 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-corporate">
            <div className="max-w-2xl">
              <div className="divider-gold mb-4"></div>
              <span className="inline-block px-4 py-1 border border-[#b8860b] text-[#d4af37] text-sm font-medium tracking-wider uppercase mb-4">
                Product Category
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {product?.title}
              </h1>
              <div className="flex items-center gap-6 mt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#d4af37]">{product?.subProducts?.length}</div>
                  <div className="text-white/70 text-sm">Products</div>
                </div>
                <div className="w-px h-12 bg-white/20"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#d4af37]">40+</div>
                  <div className="text-white/70 text-sm">Years Experience</div>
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
            <Link href="/products" className="text-gray-500 hover:text-[#1a365d]">Products</Link>
            <span className="text-gray-400">/</span>
            <span className="text-[#1a365d] font-medium">{product?.title}</span>
          </nav>
        </div>
      </div>

      {/* Description Section */}
      <section className="py-16 bg-white">
        <div className="container-corporate">
          <div className="max-w-3xl">
            <span className="section-subtitle">Overview</span>
            <h2 className="section-title mb-4">About {product?.title}</h2>
            <div className="divider-gold mb-8"></div>
            <div className="space-y-4">
              {product?.description?.map((desc, i) => (
                <p key={i} className="text-gray-600 leading-relaxed">
                  {desc}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sub Products Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-corporate">
          <div className="text-center mb-12">
            <span className="section-subtitle">Browse</span>
            <h2 className="section-title">Range of Products</h2>
            <div className="divider-gold mx-auto mt-4"></div>
            <p className="text-gray-600 mt-6">
              We fulfill your requirements with our wide range of {product?.title.toLowerCase()}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {product?.subProducts?.map((subProduct, i) => (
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

      {/* CTA */}
      <section className="py-16 bg-[#1a365d]">
        <div className="container-corporate">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Need More Information?</h2>
              <p className="text-white/70">Contact us for detailed specifications and pricing.</p>
            </div>
            <div className="flex gap-4">
              <Link href="/contact-us" className="btn-accent inline-flex items-center gap-2">
                Get a Quote
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a href="tel:+919979125958" className="px-6 py-3 bg-transparent text-white font-medium border-2 border-white hover:bg-white hover:text-[#1a365d] transition-colors duration-200">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
