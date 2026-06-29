"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

export default function Header() {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchActive]);

  const handleBlur = () => {
    if (inputRef.current && inputRef.current.value.trim() === "") {
      setIsSearchActive(false);
    }
  };

  return (
    // Уменьшил padding для мобилок, чтобы шапка была компактнее
    <div className="w-full h-fit flex flex-col gap-3 lg:gap-4 bg-light-green px-3.5 lg:px-6 py-3 lg:py-4 rounded-[30px] lg:rounded-[60px] z-50">
      
      {/* ВЕРХНЯЯ ЧАСТЬ: Логотип и контакты */}
      {/* Добавлен flex-wrap, чтобы на маленьких экранах контакты падали под логотип */}
      <div className="flex flex-wrap md:flex-nowrap justify-center md:justify-between items-center gap-4 w-full">
        <Link href="/">
          <div className="flex gap-2.5 lg:gap-6.5 items-center">
            <Image
              src="/svg/logo.svg"
              alt="logo"
              width={95}
              height={97}
              className="w-10 md:w-16 lg:w-23.75"
            />
            {/* Текст логотипа чуть увеличен для мобилок (text-base вместо text-sm) */}
            <h1 className="font-unbounded font-black text-base md:text-2xl lg:text-4xl text-bg-dark text-center md:text-left">
              Дакант ЭкоМебель
            </h1>
          </div>
        </Link>

        <div className="flex gap-2 lg:gap-2.5 items-center">
          {/* Иконка Telegram */}
          <div className="bg-white p-2 lg:p-3.5 rounded-xl lg:rounded-[27px] group cursor-pointer flex items-center justify-center">
            <svg className="w-5 lg:w-13.5 h-auto" width="54" height="54" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path className="group-hover:fill-[#27A7E7] duration-200" d="M27 0C12.096 0 0 12.096 0 27C0 41.904 12.096 54 27 54C41.904 54 54 41.904 54 27C54 12.096 41.904 0 27 0ZM39.528 18.36C39.123 22.626 37.368 32.994 36.477 37.773C36.099 39.798 35.343 40.473 34.641 40.554C33.075 40.689 31.887 39.528 30.375 38.529C27.999 36.963 26.649 35.991 24.354 34.479C21.681 32.724 23.409 31.752 24.948 30.186C25.353 29.781 32.265 23.49 32.4 22.923C32.4188 22.8371 32.4163 22.748 32.3927 22.6633C32.3692 22.5786 32.3254 22.5009 32.265 22.437C32.103 22.302 31.887 22.356 31.698 22.383C31.455 22.437 27.675 24.948 20.304 29.916C19.224 30.645 18.252 31.023 17.388 30.996C16.416 30.969 14.58 30.456 13.203 29.997C11.502 29.457 10.179 29.16 10.287 28.215C10.341 27.729 11.016 27.243 12.285 26.73C20.169 23.301 25.407 21.033 28.026 19.953C35.532 16.821 37.071 16.281 38.097 16.281C38.313 16.281 38.826 16.335 39.15 16.605C39.42 16.821 39.501 17.118 39.528 17.334C39.501 17.496 39.555 17.982 39.528 18.36Z" fill="#5A5A5A"/>
            </svg>
          </div>

          {/* Иконка VK */}
          <div className="bg-white p-2 lg:p-3.5 rounded-xl lg:rounded-[27px] group cursor-pointer flex items-center justify-center">
            <svg className="w-5 lg:w-13.5 h-auto" width="54" height="54" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path className="group-hover:fill-[#0077FF] duration-200" d="M14.7071 0H7.80525C1.4985 0 0 1.49963 0 7.79288V14.6959C0 21.0004 1.48837 22.5 7.79288 22.5H14.6959C21.0004 22.5 22.5 21.0116 22.5 14.7071V7.80525C22.5 1.4985 21.0116 0 14.7071 0ZM18.1642 16.0538H16.5229C15.9019 16.0538 15.7151 15.5509 14.6014 14.4371C13.6294 13.5 13.2188 13.383 12.9724 13.383C12.6326 13.383 12.5392 13.4764 12.5392 13.9455V15.4215C12.5392 15.8209 12.4099 16.0549 11.367 16.0549C10.3551 15.9861 9.37387 15.6783 8.50399 15.1568C7.6341 14.6352 6.90036 13.9147 6.363 13.0545C5.08765 11.4688 4.20078 9.60687 3.77325 7.61737C3.77325 7.371 3.86663 7.14825 4.33575 7.14825H5.97713C6.399 7.14825 6.55087 7.33613 6.71513 7.76925C7.51162 10.1138 8.87062 12.1522 9.42188 12.1522C9.63338 12.1522 9.72563 12.0589 9.72563 11.5312V9.117C9.65588 8.01562 9.07088 7.92225 9.07088 7.524C9.07839 7.41896 9.12653 7.32097 9.20507 7.25083C9.28362 7.18068 9.3864 7.14389 9.49162 7.14825H12.0701C12.4222 7.14825 12.5392 7.32375 12.5392 7.74563V11.0036C12.5392 11.3558 12.6911 11.4727 12.7969 11.4727C13.0084 11.4727 13.1715 11.3558 13.5585 10.9688C14.3897 9.95506 15.0688 8.8257 15.5745 7.61625C15.6265 7.47118 15.7244 7.34702 15.8533 7.26257C15.9822 7.17812 16.1351 7.13799 16.2889 7.14825H17.9303C18.4219 7.14825 18.5265 7.39463 18.4219 7.74563C17.8251 9.08263 17.0866 10.3518 16.2191 11.5312C16.0425 11.8013 15.9716 11.9419 16.2191 12.258C16.3822 12.5044 16.9571 12.9848 17.3441 13.4415C17.9063 14.0027 18.3733 14.6517 18.7267 15.363C18.8674 15.8198 18.6322 16.0538 18.1642 16.0538Z" fill="#5A5A5A"/>
            </svg>
          </div>

          {/* Иконка OK */}
          <div className="bg-white p-2 lg:p-3.5 rounded-xl lg:rounded-[27px] group cursor-pointer flex items-center justify-center">
            <svg className="w-5 lg:w-13.5 h-auto" width="54" height="54" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect className="group-hover:fill-[#FF7700] duration-200" width="22.5" height="22.5" rx="5.41667" fill="#5A5A5A"/>
              <path d="M11.2501 9.78224C12.8008 9.78224 14.0579 8.52517 14.0579 6.97449C14.0579 5.42382 12.8008 4.16675 11.2501 4.16675C9.69945 4.16675 8.44238 5.42382 8.44238 6.97449C8.44238 8.52517 9.69945 9.78224 11.2501 9.78224Z" stroke="white" strokeWidth="2.0969" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6.25 10.8757C7.62024 12.1119 9.40116 12.7945 11.2466 12.7907C13.1684 12.7907 14.9285 12.0695 16.25 10.8757M8.19001 18.4406L10.6353 12.7937M14.3028 18.4406L11.8473 12.7695" stroke="white" strokeWidth="2.54539" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <a
            href="tel:+78463030648"
            className="font-bold text-[13px] px-3 lg:text-[32px] py-2 lg:px-8.5 lg:py-4.5 bg-bg-dark text-white rounded-[21px] lg:rounded-[50px] hover:bg-black duration-300 whitespace-nowrap"
          >
            +7 (846) 303-06-48
          </a>
        </div>
      </div>

      {/* НИЖНЯЯ ЧАСТЬ: Навигация и поиск */}
      <div className="w-full">
        <div
          className={`flex items-center p-1.5 lg:p-2 rounded-full transition-colors duration-300 border ${
            isSearchActive
              ? "bg-white border-green-600 shadow-sm"
              : "bg-[#ffffff] border-transparent"
          }`}
          onClick={() => {
            if (!isSearchActive) setIsSearchActive(true);
          }}
        >
          {/* Блок с кнопками навигации */}
          <div
            // Добавил [&::-webkit-scrollbar]:hidden, чтобы убрать полосу прокрутки на Android/iOS, оставив сам скролл
            // Изменил max-w-2/3 на max-w-[70%] (или max-w-[80%])
            className={`flex gap-2.5 overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden transition-all duration-500 ease-in-out ${
              isSearchActive
                ? "max-w-0 opacity-0 px-0"
                : "max-w-[75%] lg:max-w-[80%] opacity-100 px-1 lg:px-2"
            }`}
          >
            <Link
              href="/About"
              className="bg-[#007A1A] hover:bg-[#006014] text-white px-4 py-2 lg:px-8.5 lg:py-3.25 lg:text-[32px] rounded-full text-sm font-medium transition-colors"
            >
              О компании
            </Link>
            <Link
              href="/Catalog"
              className="bg-[#007A1A] hover:bg-[#006014] text-white px-4 py-2 lg:px-8.5 lg:py-3.25 lg:text-[32px] rounded-full text-sm font-medium transition-colors"
            >
              Каталог
            </Link>
            <Link
              href="/Docs"
              className="bg-[#007A1A] hover:bg-[#006014] text-white px-4 py-2 lg:px-8.5 lg:py-3.25 lg:text-[32px] rounded-full text-sm font-medium transition-colors"
            >
              Документация
            </Link>
          </div>

          {/* Блок поиска (инпут + иконка) */}
          <div className="flex flex-1 items-center justify-end h-full">
            <input
              ref={inputRef}
              type="text"
              placeholder="Поиск по товарам..."
              onBlur={handleBlur}
              className={`bg-transparent outline-none h-full text-gray-800 placeholder-gray-400 text-sm lg:text-xl transition-all duration-500 ease-in-out ${
                isSearchActive
                  ? "w-full px-4 opacity-100"
                  : "w-0 px-0 opacity-0 pointer-events-none"
              }`}
            />

            <button
              className="shrink-0 p-2 mr-1 rounded-full border-2 border-gray-600 hover:border-black hover:bg-gray-100 transition-colors flex items-center justify-center cursor-pointer"
              onClick={(e) => {
                if (isSearchActive) {
                  console.log("Ищем:", inputRef.current?.value);
                } else {
                  setIsSearchActive(true);
                }
              }}
            >
              <svg
                className="w-5 h-5 lg:w-9 lg:h-9 text-gray-800"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}