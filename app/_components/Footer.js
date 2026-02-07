import Image from "next/image";
import Link from "next/link";
import jsonData from "../data.json";

const quickLinks = [
  { title: "Home", path: "/" },
  { title: "About Us", path: "/about-us" },
  { title: "Products", path: "/products" },
  { title: "Our Clients", path: "/our-clients" },
  { title: "Contact", path: "/contact-us" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a365d] text-white">
      {/* Main Footer */}
      <div className="container-corporate py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/logo.png"
                width={160}
                height={80}
                alt="Urmila Group"
                className="h-14 sm:h-16 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Your trusted partner in wire manufacturing and industrial packaging solutions since 1983. ISO certified quality products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              Quick Links
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-[#b8860b] -mb-2"></span>
            </h3>
            <ul className="space-y-3 mt-4">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.path}
                    className="text-white/70 hover:text-[#d4af37] text-sm transition-colors flex items-center gap-2"
                  >
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              Our Products
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-[#b8860b] -mb-2"></span>
            </h3>
            <ul className="space-y-3 mt-4">
              {jsonData.products.map((product, i) => (
                <li key={i}>
                  <Link
                    href={`/products/${product.id}`}
                    className="text-white/70 hover:text-[#d4af37] text-sm transition-colors flex items-center gap-2"
                  >
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              Contact Us
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-[#b8860b] -mb-2"></span>
            </h3>
            <ul className="space-y-4 mt-4">
              <li>
                <a href="tel:+919979125958" className="flex items-start gap-3 text-white/70 hover:text-[#d4af37] transition-colors">
                  <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-sm">Call Us</span>
                    <span className="block text-white font-medium">+91 99791 25958</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:ppatel@udaywire.com" className="flex items-start gap-3 text-white/70 hover:text-[#d4af37] transition-colors">
                  <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-sm">Email Us</span>
                    <span className="block text-white font-medium">ppatel@udaywire.com</span>
                    <span className="block text-white font-medium">gautam@udaywire.com</span>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <span className="block text-sm">Location</span>
                  <span className="block text-white font-medium">Zarol, Kheda, Gujarat</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-corporate py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              &copy; {new Date().getFullYear()} Urmila Group of Companies. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/privacy-policy" className="text-white/50 hover:text-[#d4af37] transition-colors">
                Privacy Policy
              </Link>
              <span className="text-white/30">|</span>
              <p className="text-white/50">
                Designed by{" "}
                <Link
                  href="https://logamdigital.com"
                  className="text-[#d4af37] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Logam Digital
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
