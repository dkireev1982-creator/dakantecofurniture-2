"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// Импорт базовых стилей Swiper
import "swiper/css";

interface CarouselProps {
  slides: React.ReactNode[]; // Массив готовых карточек
  buttonPosition?: "left" | "center"; // Позиция кнопок
  buttonTheme?: "dark" | "light"; // Цвет кнопок (черные или светлые)
  spaceBetween?: number; // Отступ между слайдами
}

export default function Carousel({
  slides,
  buttonPosition = "left",
  buttonTheme = "dark",
  spaceBetween = 45,
}: CarouselProps) {
  // Реф для хранения экземпляра свайпера, чтобы управлять им из наших кнопок
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="relative w-full">
      {/* Сам слайдер */}
      <Swiper
        modules={[Navigation]}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        spaceBetween={spaceBetween}
        // 'auto' позволяет задавать ширину слайдам через обычные Tailwind классы на самих карточках
        slidesPerView="auto"
        className="w-full"
      >
        {slides.map((slide, index) => (
          // Класс !w-auto отключает жесткую ширину свайпера, позволяя карточке быть своего размера
          <SwiperSlide key={index} className="w-auto!">
            {slide}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Блок с кнопками навигации */}
      <div
        className={`mt-21.25 flex gap-4 ${
          buttonPosition === "center" ? "justify-center" : "justify-start"
        }`}
      >
        {/* Кнопка "Назад" */}
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-colors shrink-0 ${
            buttonTheme === "dark"
              ? "bg-black text-white hover:bg-gray-800"
              : "bg-[#F4F5F4] text-gray-400 hover:bg-[#e0e0e0] hover:text-black"
          }`}
        >
          <svg
            className="w-12 h-12"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Кнопка "Вперед" */}
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-colors shrink-0 ${
            buttonTheme === "dark"
              ? "bg-black text-white hover:bg-gray-800"
              : "bg-[#F4F5F4] text-gray-400 hover:bg-[#e0e0e0] hover:text-black"
          }`}
        >
          <svg
            className="w-12 h-12"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
