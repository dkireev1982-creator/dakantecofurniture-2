'use client';

import { useEffect, useState } from 'react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderModal({ isOpen, onClose }: OrderModalProps) {
  // Состояния для нашей формы
  const [phone, setPhone] = useState('');
  const [isAgreed, setIsAgreed] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Очищаем форму при каждом закрытии модалки, чтобы при следующем открытии она была пустой
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setIsSubmitted(false);
        setPhone('');
        setIsAgreed(false);
      }, 300); // Небольшая задержка, чтобы юзер не видел сброс формы во время анимации закрытия
    } else {
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Если окно закрыто, не рендерим его
  if (!isOpen) return null;

  // Закрытие по клику на темный фон
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Кастомная функция для маски телефона: +7 (999) 999-99-99
  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value.replace(/\D/g, ''); // Оставляем только цифры
    if (!input) return setPhone('');
    
    // Пропускаем первую 7 или 8, так как мы жестко задаем +7
    const digits = input.startsWith('7') || input.startsWith('8') ? input.slice(1) : input;
    
    let formatted = '+7';
    if (digits.length > 0) formatted += ` (${digits.substring(0, 3)}`;
    if (digits.length > 3) formatted += `) ${digits.substring(3, 6)}`;
    if (digits.length > 6) formatted += `-${digits.substring(6, 8)}`;
    if (digits.length > 8) formatted += `-${digits.substring(8, 10)}`;
    
    setPhone(formatted);
  };

  // Обработчик отправки формы
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Предотвращаем перезагрузку страницы
    
    // Здесь обычно идет отправка данных на сервер (fetch/axios)
    console.log('Отправка заказа. Телефон:', phone);
    
    // Показываем экран успеха
    setIsSubmitted(true);
    
    // Автоматически закрываем окно через 3 секунды
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={handleBackdropClick}
    >
      <div 
        className="relative w-full max-w-[600px] bg-[#fafafa] rounded-[32px] border-[6px] border-main-green p-8 md:p-12 shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Условный рендеринг: показываем либо сообщение об успехе, либо форму */}
        {isSubmitted ? (
          // ================= ЭКРАН УСПЕХА =================
          <div className="flex flex-col items-center justify-center py-10 animate-fade-in">
            <div className="bg-green-100 rounded-full p-4 mb-6">
              <svg className="w-16 h-16 text-main-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-[32px] font-extrabold text-center text-black mb-4">
              Заказ оформлен!
            </h2>
            <p className="text-gray-500 text-center text-[16px] max-w-[350px]">
              Спасибо за доверие. Мы свяжемся с вами по номеру <br/>
              <span className="font-bold text-black">{phone}</span> <br/>
              в течение 10 минут.
            </p>
          </div>
        ) : (
          // ================= ЭКРАН ФОРМЫ =================
          <>
            <h2 className="text-[32px] font-extrabold text-center text-black mb-4">
              Сделать заказ
            </h2>
            <p className="text-gray-500 text-center mb-10 text-[16px] leading-relaxed max-w-[450px] mx-auto">
              Введите необходимые параметры и мы рассчитаем стоимость в течение 10 минут и позвоним
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <input 
                type="text" 
                placeholder="Иван" 
                className="w-full border border-gray-800 rounded-xl px-5 py-4 outline-none focus:border-main-green transition-colors bg-white text-lg placeholder:text-gray-300"
                required
              />

              <input 
                type="tel" 
                value={phone}
                onChange={handlePhoneInput}
                placeholder="+7 (___) ___-__-__" 
                className="w-full border border-gray-800 rounded-xl px-5 py-4 outline-none focus:border-main-green transition-colors bg-white text-lg placeholder:text-gray-300 font-medium"
                required
              />

              <div className="flex justify-center mt-4 mb-6">
                <button 
                  type="submit"
                  disabled={!isAgreed} // Блокируем кнопку, если галочка не стоит
                  className={`font-bold py-3 px-12 rounded-lg transition-all text-lg ${
                    isAgreed 
                      ? 'bg-main-green hover:bg-green-800 text-white cursor-pointer shadow-md hover:shadow-lg' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Заказать
                </button>
              </div>

              <label className="flex items-start gap-4 cursor-pointer max-w-[400px] mx-auto group">
                <input 
                  type="checkbox" 
                  checked={isAgreed}
                  onChange={(e) => setIsAgreed(e.target.checked)}
                  className="mt-1 w-6 h-6 shrink-0 rounded border-gray-400 text-main-green focus:ring-main-green cursor-pointer"
                  required
                />
                <span className="text-gray-400 text-sm font-medium leading-snug group-hover:text-gray-600 transition-colors">
                  Оставляя свои данные я согласен с политикой компании и ее правилами.
                </span>
              </label>
            </form>
          </>
        )}
      </div>
    </div>
  );
}