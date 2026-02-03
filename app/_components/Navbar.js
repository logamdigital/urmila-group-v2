"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HiBars3 } from "react-icons/hi2";
import { LiaTimesSolid } from "react-icons/lia";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const navbarArr = [
  { title: "Home", path: "/" },
  { title: "About Us", path: "/about-us" },
  { title: "Products", path: "/products" },
  { title: "Our Clients", path: "/our-clients" },
  { title: "Certifications", path: "/certificates" },
  { title: "Contact", path: "/contact-us" },
];

export default function Navbar() {
  const [isActive, setIsActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathName = usePathname();

  const menuHandler = () => {
    setIsActive(!isActive);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const handleClickOutside = (e) => {
      if (isActive && !e.target.closest('.mobile-menu') && !e.target.closest('.menu-button')) {
        setIsActive(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isActive]);

  return (
    <header className={clsx(
      "sticky top-0 z-50 transition-all duration-300",
      scrolled ? "shadow-lg" : ""
    )}>
      <nav className="bg-white border-b border-gray-200">
        <div className="container-corporate">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Image
                src="/logo.png"
                width={200}
                height={100}
                alt="Urmila Group"
                className="h-14 sm:h-16 w-auto object-contain"
              />
              <div>
                <span className="block text-[#1a365d] font-bold text-sm sm:text-lg leading-tight">URMILA GROUP</span>
                <span className="block text-[#b8860b] text-[10px] sm:text-xs tracking-wider">OF COMPANIES</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden lg:flex items-center">
              {navbarArr.map((nav_item, i) => {
                const isCurrentPath = pathName === nav_item.path;
                return (
                  <li key={i}>
                    <Link
                      href={nav_item.path}
                      className={clsx(
                        "px-4 py-2 text-sm font-medium transition-all duration-200 relative",
                        isCurrentPath
                          ? "text-[#1a365d]"
                          : "text-gray-600 hover:text-[#1a365d]"
                      )}
                    >
                      {nav_item.title}
                      {isCurrentPath && (
                        <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#b8860b]"></span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:block">
              <Link
                href="/contact-us"
                className="btn-primary inline-flex items-center gap-2"
              >
                Get a Quote
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={menuHandler}
              className="menu-button lg:hidden p-2 text-[#1a365d] hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isActive ? (
                <LiaTimesSolid size={28} />
              ) : (
                <HiBars3 size={28} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={clsx(
            "mobile-menu lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-gray-100",
            isActive ? "max-h-[500px]" : "max-h-0"
          )}
        >
          <div className="container-corporate py-4">
            <ul className="flex flex-col">
              {navbarArr.map((nav_item, i) => {
                const isCurrentPath = pathName === nav_item.path;
                return (
                  <li key={i}>
                    <Link
                      href={nav_item.path}
                      onClick={() => setIsActive(false)}
                      className={clsx(
                        "block px-4 py-3 text-sm font-medium transition-all duration-200 border-l-4",
                        isCurrentPath
                          ? "text-[#1a365d] bg-gray-50 border-[#b8860b]"
                          : "text-gray-600 hover:text-[#1a365d] hover:bg-gray-50 border-transparent"
                      )}
                    >
                      {nav_item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 px-4">
              <Link
                href="/contact-us"
                onClick={() => setIsActive(false)}
                className="btn-primary w-full text-center block"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
