"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Car } from "@/lib/types";
import CarCard from "./CarCard";

export default function FeaturedCarousel({ cars }: { cars: Car[] }) {
  const [init, setInit] = useState(false);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  if (!cars || cars.length === 0) return null;

  return (
    <div className="w-full relative py-8 md:py-16">
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        initialSlide={Math.max(0, Math.floor(cars.length / 2))}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 150,
          modifier: 2.5,
          slideShadows: true,
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onInit={(swiper) => {
          // @ts-ignore
          swiper.params.navigation.prevEl = prevRef.current;
          // @ts-ignore
          swiper.params.navigation.nextEl = nextRef.current;
          swiper.navigation.init();
          swiper.navigation.update();
          setInit(true);
        }}
        modules={[EffectCoverflow, Navigation]}
        className="w-full max-w-[100vw] overflow-hidden featured-swiper"
      >
        {cars.map((car) => (
          <SwiperSlide key={car.id} className="featured-slide">
            <div className="h-full transform-gpu transition-all duration-300 relative">
              <CarCard car={car} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Arrows */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex justify-between items-center w-full max-w-5xl px-4 md:px-8 pointer-events-none transition-opacity duration-300 ${init ? 'opacity-100' : 'opacity-0'}`}>
        <button
          ref={prevRef}
          className="w-10 h-10 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center text-ink shadow-2xl hover:bg-amber transition-colors pointer-events-auto z-20 hover:scale-105 active:scale-95"
          aria-label="Previous car"
        >
          <ChevronLeft size={24} className="md:w-7 md:h-7" />
        </button>
        <button
          ref={nextRef}
          className="w-10 h-10 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center text-ink shadow-2xl hover:bg-amber transition-colors pointer-events-auto z-20 hover:scale-105 active:scale-95"
          aria-label="Next car"
        >
          <ChevronRight size={24} className="md:w-7 md:h-7" />
        </button>
      </div>

      <style jsx global>{`
        .featured-slide {
          width: 280px !important;
        }
        @media (min-width: 640px) {
          .featured-slide {
            width: 320px !important;
          }
        }
        @media (min-width: 768px) {
          .featured-slide {
            width: 380px !important;
          }
        }

        .featured-swiper {
          padding-bottom: 2rem !important;
          padding-top: 2rem !important;
        }
        
        .featured-swiper .swiper-slide {
          transition: filter 0.4s ease, opacity 0.4s ease;
        }
        
        /* Darken inactive slides for the 3D effect */
        .featured-swiper .swiper-slide:not(.swiper-slide-active) {
          filter: brightness(0.3) contrast(1.1);
        }
        
        .featured-swiper .swiper-slide-shadow-left,
        .featured-swiper .swiper-slide-shadow-right {
          border-radius: 1rem;
          background-image: none !important;
        }
        
        /* Prevent interactions on inactive slides */
        .featured-swiper .swiper-slide:not(.swiper-slide-active) > div {
          pointer-events: none;
        }
        
        /* Disable state for arrows */
        .swiper-button-disabled {
          opacity: 0.35;
          cursor: not-allowed;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}
