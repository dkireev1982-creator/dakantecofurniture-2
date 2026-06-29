"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Header from "../components/Header"
import ProductCard from "../components/ProductCard" 
import { PRODUCTS } from "../data/products"

const COLORS = ['#E5E5E5', '#8E674F', '#859688', '#7E6D9C', '#C2BCAD', '#4270B7', '#F3EFE6'];

export default function Catalog() {
  // Состояние для открытия/закрытия фильтра на мобильных устройствах
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const [filters, setFilters] = useState({
    priceMin: '',
    priceMax: '',
    availability: [] as string[],
    widthMin: '',
    widthMax: '',
    lengthMin: '',
    lengthMax: '',
    colors: [] as string[],
    type: ''
  });

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const pMin = filters.priceMin ? Number(filters.priceMin) : 0;
      const pMax = filters.priceMax ? Number(filters.priceMax) : Infinity; 
      if (product.price < pMin || product.price > pMax) return false;

      const wMin = filters.widthMin ? Number(filters.widthMin) : 0;
      const wMax = filters.widthMax ? Number(filters.widthMax) : Infinity;
      if (product.width < wMin || product.width > wMax) return false;

      const lMin = filters.lengthMin ? Number(filters.lengthMin) : 0;
      const lMax = filters.lengthMax ? Number(filters.lengthMax) : Infinity;
      if (product.length < lMin || product.length > lMax) return false;

      if (filters.type && product.type !== filters.type) return false;

      if (filters.availability.length > 0 && !filters.availability.includes(product.availability)) return false;

      if (filters.colors.length > 0 && !filters.colors.includes(product.color)) return false;

      return true;
    });
  }, [filters]);

  const toggleAvailability = (value: string) => {
    setFilters(prev => ({
      ...prev,
      availability: prev.availability.includes(value)
        ? prev.availability.filter(v => v !== value)
        : [...prev.availability, value]
    }));
  };

  const toggleColor = (color: string) => {
    setFilters(prev => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color]
    }));
  };

  const resetFilters = () => {
    setFilters({
      priceMin: '', priceMax: '', availability: [], widthMin: '', widthMax: '', lengthMin: '', lengthMax: '', colors: [], type: ''
    });
  };

  const preventInvalidChars = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === '-' || e.key === 'e' || e.key === 'E') {
      e.preventDefault();
    }
  };

  return (
    // Адаптивные отступы и скругления главного контейнера
    <main className="w-full lg:w-auto mx-0 lg:mx-7.5 flex flex-col gap-6 lg:gap-10 bg-FB rounded-t-[30px] lg:rounded-t-[60px] pb-12 lg:pb-19.25 relative overflow-hidden mt-4 lg:mt-7.5 min-h-screen">
      <Header />
      
      {/* Прячем фоновые линии на мобилках */}
      <Image
        src="/svg/bg-lines.svg"
        alt="bg-lines"
        width={1265}
        height={1113}
        className="hidden lg:block w-316.25 h-auto absolute left-200.25 top-40 -z-10"
      />

      {/* Заменили flex на flex-col lg:flex-row, чтобы на мобилках блоки шли друг под другом */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 px-4 xl:pl-5.75 xl:pr-14 lg:pr-0 relative z-10">
        
        {/* Кнопка открытия фильтров (только для мобильных) */}
        <div className="w-full lg:hidden">
          <button 
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="w-full bg-white border-2 border-main-green text-main-green font-bold text-lg rounded-2xl py-3 px-6 flex items-center justify-between shadow-sm"
          >
            <span>Настройка фильтров</span>
            <svg 
              className={`w-6 h-6 transition-transform duration-300 ${isMobileFilterOpen ? 'rotate-180' : ''}`} 
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* ================= ЛЕВАЯ ПАНЕЛЬ ================= */}
        {/* Скрываем на мобилках, если isMobileFilterOpen === false. На десктопе показываем всегда */}
        <aside className={`w-full lg:w-[320px] bg-white rounded-3xl lg:rounded-[40px] p-6 lg:p-8 shadow-sm shrink-0 h-fit transition-all duration-300 ${isMobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
          <h2 className="text-2xl lg:text-3xl font-bold text-main-green mb-6 lg:mb-8">Фильтр</h2>

          {/* Цена */}
          <div className="mb-6 lg:mb-8">
            <h3 className="font-bold mb-3 lg:mb-4">Цена</h3>
            <div className="flex items-center gap-3 lg:gap-4">
              <input 
                type="number" min="0" onKeyDown={preventInvalidChars}
                placeholder="От 0" value={filters.priceMin}
                onChange={(e) => setFilters({...filters, priceMin: e.target.value})}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-main-green text-sm lg:text-base"
              />
              <span className="w-4 h-[1px] bg-gray-400 shrink-0"></span>
              <input 
                type="number" min="0" onKeyDown={preventInvalidChars}
                placeholder="1350" value={filters.priceMax}
                onChange={(e) => setFilters({...filters, priceMax: e.target.value})}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-main-green text-sm lg:text-base"
              />
            </div>
          </div>

          {/* Наличие товара */}
          <div className="mb-6 lg:mb-8 flex flex-col gap-3">
            <h3 className="font-bold mb-1 lg:mb-2">Наличие товара</h3>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={filters.availability.includes('in_stock')} onChange={() => toggleAvailability('in_stock')} className="w-5 h-5 accent-main-green" />
              <span className="text-sm lg:text-base">В наличие</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={filters.availability.includes('preorder')} onChange={() => toggleAvailability('preorder')} className="w-5 h-5 accent-main-green" />
              <span className="text-sm lg:text-base">Предзаказ</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={filters.availability.includes('out_of_stock')} onChange={() => toggleAvailability('out_of_stock')} className="w-5 h-5 accent-main-green" />
              <span className="text-sm lg:text-base">Нет в наличие</span>
            </label>
          </div>

          {/* Ширина */}
          <div className="mb-6 lg:mb-8">
            <h3 className="font-bold mb-3 lg:mb-4">Ширина(мм)</h3>
            <div className="flex items-center gap-3 lg:gap-4">
              <input 
                type="number" min="0" onKeyDown={preventInvalidChars}
                placeholder="От 0" value={filters.widthMin} 
                onChange={(e) => setFilters({...filters, widthMin: e.target.value})} 
                className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-main-green text-sm lg:text-base" 
              />
              <span className="w-4 h-[1px] bg-gray-400 shrink-0"></span>
              <input 
                type="number" min="0" onKeyDown={preventInvalidChars}
                placeholder="1350" value={filters.widthMax} 
                onChange={(e) => setFilters({...filters, widthMax: e.target.value})} 
                className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-main-green text-sm lg:text-base" 
              />
            </div>
          </div>

          {/* Длина */}
          <div className="mb-6 lg:mb-8">
            <h3 className="font-bold mb-3 lg:mb-4">Длина(мм)</h3>
            <div className="flex items-center gap-3 lg:gap-4">
              <input 
                type="number" min="0" onKeyDown={preventInvalidChars}
                placeholder="От 0" value={filters.lengthMin} 
                onChange={(e) => setFilters({...filters, lengthMin: e.target.value})} 
                className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-main-green text-sm lg:text-base" 
              />
              <span className="w-4 h-[1px] bg-gray-400 shrink-0"></span>
              <input 
                type="number" min="0" onKeyDown={preventInvalidChars}
                placeholder="1350" value={filters.lengthMax} 
                onChange={(e) => setFilters({...filters, lengthMax: e.target.value})} 
                className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-main-green text-sm lg:text-base" 
              />
            </div>
          </div>

          {/* Цвет */}
          <div className="mb-6 lg:mb-8">
            <h3 className="font-bold mb-3 lg:mb-4">Цвет</h3>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => toggleColor(color)}
                  className={`w-8 h-8 rounded-md transition-all ${filters.colors.includes(color) ? 'ring-2 ring-offset-2 ring-main-green' : 'border border-gray-200'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Товар */}
          <div className="mb-8 lg:mb-10 flex flex-col gap-3">
            <h3 className="font-bold mb-1 lg:mb-2">Товар</h3>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="product_type" checked={filters.type === 'sofa'} onChange={() => setFilters({...filters, type: 'sofa'})} className="w-5 h-5 accent-main-green" />
              <span className="text-sm lg:text-base">Диван</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="product_type" checked={filters.type === 'armchair'} onChange={() => setFilters({...filters, type: 'armchair'})} className="w-5 h-5 accent-main-green" />
              <span className="text-sm lg:text-base">Кресла</span>
            </label>
          </div>

          {/* Кнопки */}
          <div className="flex flex-col gap-3 lg:gap-4">
            {/* На мобилках при нажатии на эту кнопку логично закрыть фильтр, чтобы показать товары */}
            <button 
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full bg-bg-dark text-white rounded-full py-3 lg:py-4 px-4 lg:px-6 flex items-center justify-between hover:bg-black transition"
            >
              <span className="font-bold text-sm lg:text-base">Найдено товар({filteredProducts.length})</span>
              <svg className="w-5 h-5 lg:w-6 lg:h-6 text-main-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19L19 5M19 5v10M19 5H9" /></svg>
            </button>
            <button onClick={resetFilters} className="w-full bg-white border-2 border-bg-dark text-main-green font-bold text-sm lg:text-base rounded-full py-3 lg:py-4 px-6 hover:bg-gray-50 transition">
              Сбросить
            </button>
          </div>
        </aside>

        {/* ================= ПРАВАЯ ЧАСТЬ ================= */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6 lg:gap-8 justify-items-center sm:justify-items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="w-full h-48 lg:h-64 flex items-center justify-center bg-white rounded-3xl border border-gray-100 shadow-sm p-4 text-center">
              <p className="text-lg lg:text-xl text-gray-500 font-medium">По вашему запросу ничего не найдено</p>
            </div>
          )}
        </div>

      </div>
    </main>
  )
}