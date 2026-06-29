'use client';

import { useState } from 'react';
import { Product } from '../data/products';
import OrderButton from './OrderButton';
import OrderModal from './OrderModal';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOrderClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsModalOpen(true);
  };

  return (
    <>
    <div 
      className="group w-full max-w-[540px] h-[780px] [perspective:1000px] cursor-pointer mx-auto"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div 
        className={`relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:scale-105 group-hover:-translate-y-2 group-hover:shadow-2xl rounded-[60px] ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        
        {/* ЛИЦЕВАЯ СТОРОНА */}
        <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-white rounded-[60px] p-7 flex flex-col items-center justify-between shadow-lg border border-gray-100">
          <h3 className="text-5xl font-bold text-main-green text-center">
            {product.title}
          </h3>

          <div className="bg-[#f7f8f7] px-10 py-2.75 rounded-full mt-12.5">
            <span className="text-2xl font-bold text-gray-800">
              {product.fabric}
            </span>
          </div>

          <div className="relative w-full flex-1 my-4 flex items-center justify-center">
            <img 
              src={product.image} 
              alt={product.title} 
              className="object-contain w-full h-full drop-shadow-md"
            />
          </div>

          <OrderButton onClick={handleOrderClick}></OrderButton>
        </div>

        {/* ОБРАТНАЯ СТОРОНА */}
        <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-light-green rounded-[60px] p-6 flex flex-col shadow-lg text-center">
          
          <div className="flex-1 flex flex-col items-center justify-center w-full">
            <h3 className="text-[40px] font-bold text-main-green">
              {product.title}
            </h3>
            <p className="text-black font-medium mt-6 leading-relaxed text-[24px]">
              {product.description}
            </p>

            {/* Убрали mt-auto, заменили на mt-8 (или любой нужный отступ от текста) */}
            <div className="bg-white px-5 py-6 rounded-[30px] w-full text-center shadow-sm mt-8">
              <span className="text-lg font-extrabold text-black">
                Срок изготовления: {product.leadTime}
              </span>
            </div>
          </div>

          {/* Кнопка "Заказать" останется прижатой к низу благодаря flex-1 у верхнего блока */}
          <OrderButton onClick={handleOrderClick}></OrderButton>
        </div>

      </div>
    </div>
    <OrderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}