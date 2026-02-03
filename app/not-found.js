import Link from "next/link";

export default function NotFound() {
  return (
    <main className="bg-white">
      <div className="min-h-screen flex items-center justify-center">
        <div className="container-corporate">
          <div className="max-w-2xl mx-auto text-center">
            {/* 404 Number */}
            <div className="relative mb-8">
              <span className="text-[150px] md:text-[200px] font-bold text-gray-100 leading-none">404</span>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl md:text-8xl font-bold text-[#1a365d]">404</span>
              </div>
            </div>

            {/* Content */}
            <div className="divider-gold mx-auto mb-6"></div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#1a365d] mb-4">
              Page Not Found
            </h1>
            <p className="text-gray-600 mb-8 text-lg">
              Sorry, the page you are looking for doesn't exist or has been moved.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="btn-primary inline-flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Back to Home
              </Link>
              <Link href="/contact-us" className="px-6 py-3 bg-transparent text-[#1a365d] font-medium border-2 border-[#1a365d] hover:bg-[#1a365d] hover:text-white transition-colors duration-200 inline-flex items-center justify-center gap-2">
                Contact Us
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Quick Links */}
            <div className="mt-16 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">Or explore these pages:</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/about-us" className="text-[#1a365d] hover:text-[#b8860b] font-medium text-sm">
                  About Us
                </Link>
                <span className="text-gray-300">|</span>
                <Link href="/products" className="text-[#1a365d] hover:text-[#b8860b] font-medium text-sm">
                  Products
                </Link>
                <span className="text-gray-300">|</span>
                <Link href="/companies" className="text-[#1a365d] hover:text-[#b8860b] font-medium text-sm">
                  Companies
                </Link>
                <span className="text-gray-300">|</span>
                <Link href="/certificates" className="text-[#1a365d] hover:text-[#b8860b] font-medium text-sm">
                  Certifications
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
