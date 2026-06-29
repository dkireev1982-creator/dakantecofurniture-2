"use client";

interface OrderButtonProps {
  onClick: (e: React.MouseEvent) => void;
}

export default function OrderButton({ onClick }: OrderButtonProps) {
  return (
    <button
      onClick={onClick}
      // Изменения: добавили адаптивный padding-right (pr-16 lg:pr-24) и min-h, чтобы текст не пересекался с иконкой
      className="relative w-full bg-bg-dark hover:bg-black transition-colors rounded-full p-1 pr-16 lg:pr-24 flex items-center justify-center cursor-pointer min-h-14 lg:min-h-22 shrink-0 select-none"
    >
      {/* Изменения: уменьшили текст для мобилок (text-xl md:text-2xl), на десктопе вернули оригинальный [36px] */}
      <span className="text-white text-xl md:text-2xl lg:text-[36px] font-semibold">
        Заказать
      </span>

      {/* Изменения: сделали кружок адаптивным (w-12 h-12 на мобилках, оригинальный w-21.25 h-20 на десктопе) */}
      <div className="absolute right-1 bg-white rounded-full w-12 h-12 lg:w-21.25 lg:h-20 flex items-center justify-center shrink-0">
        <svg
          // Изменения: иконка тоже уменьшается на мобилке (w-6 h-6), оставаясь большой на десктопе
          className="w-6 h-6 lg:w-12.25 lg:h-12.25 text-main-green"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M5 19L19 5M19 5v10M19 5H9"
          />
        </svg>
      </div>
    </button>
  );
}