"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";

import Image from "next/image";
import jsonData from "../data.json";
import Link from "next/link";

const slider = jsonData.sliderData;

export default function Slider() {
  return (
    <section className="relative">
      <Swiper
        grabCursor={true}
        effect={"fade"}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        fadeEffect={{ crossFade: true }}
        modules={[EffectFade, Autoplay, Navigation]}
        className="w-full"
      >
        {slider?.map((slide, i) => (
          <SwiperSlide key={i} className="cursor-default">
            <div className="relative w-full h-[100vh] min-h-[600px] md:min-h-[700px]">
              <Image
                src={slide.image}
                fill
                alt={slide.title}
                className="object-cover"
                priority={i === 0}
              />
              {/* Corporate gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/90 via-[#1a365d]/70 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0">
                <div className="container-corporate h-full flex items-center">
                  <div className="max-w-3xl py-12 md:py-16 lg:py-20">
                    {/* Gold accent line */}
                    <div className="divider-gold mb-4 md:mb-6"></div>

                    {/* Badge */}
                    <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 border border-[#b8860b] text-[#d4af37] text-xs md:text-sm font-medium tracking-wider uppercase mb-3 md:mb-4">
                      Established 1983
                    </span>

                    {/* Title */}
                    <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight mb-4 md:mb-6">
                      {slide.title}
                    </h1>

                    {/* Description */}
                    <p className="text-white/80 text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 max-w-2xl leading-relaxed">
                      Your trusted partner in wire manufacturing and industrial packaging solutions across India.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                      <Link href="/products">
                        <button className="btn-accent inline-flex items-center justify-center gap-2 w-full sm:w-auto text-sm md:text-base">
                          View Our Products
                          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </button>
                      </Link>
                      <Link href="/about-us">
                        <button className="px-4 md:px-6 py-3 bg-transparent text-white font-medium border-2 border-white hover:bg-white hover:text-[#1a365d] transition-colors duration-200 w-full sm:w-auto text-sm md:text-base">
                          Learn More
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <div className="hidden md:block">
        <button className="swiper-button-prev-custom absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 lg:w-14 lg:h-14 bg-white/10 hover:bg-white/20 border border-white/30 flex items-center justify-center transition-colors">
          <svg className="w-5 h-5 lg:w-6 lg:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button className="swiper-button-next-custom absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 lg:w-14 lg:h-14 bg-white/10 hover:bg-white/20 border border-white/30 flex items-center justify-center transition-colors">
          <svg className="w-5 h-5 lg:w-6 lg:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Stats Bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#1a365d]/95 backdrop-blur-sm z-10">
        <div className="container-corporate">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            <div className="py-4 md:py-6 lg:py-8 px-2 md:px-4 text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#d4af37]">40+</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1">Years of Excellence</div>
            </div>
            <div className="py-4 md:py-6 lg:py-8 px-2 md:px-4 text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#d4af37]">6</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1">Group Companies</div>
            </div>
            <div className="py-4 md:py-6 lg:py-8 px-2 md:px-4 text-center hidden md:block">
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#d4af37]">100+</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1">Products</div>
            </div>
            <div className="py-4 md:py-6 lg:py-8 px-2 md:px-4 text-center hidden md:block">
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#d4af37]">100+</div>
              <div className="text-white/70 text-xs sm:text-sm mt-1">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
