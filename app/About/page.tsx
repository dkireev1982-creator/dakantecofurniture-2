import Image from "next/image";
import Header from "../components/Header";

export default function About() {
  return (
    <main className="w-full lg:w-auto mx-0 lg:mx-7.5 flex flex-col bg-FB pb-16 lg:pb-19.25 rounded-t-[30px] lg:rounded-t-[60px] relative overflow-hidden mt-4 lg:mt-7.5">
      <Header />
      
      {/* Прячем фоновые линии на мобильных устройствах, чтобы не захламлять фон */}
      <Image
        src="/svg/bg-lines2.svg"
        alt="bg-lines"
        width={1573}
        height={3415}
        className="hidden lg:block w-393.25 h-auto absolute left-47.75 top-55.5 z-0"
      />

      {/* ГЛАВНЫЙ БЛОК С ФОНОМ */}
      <div className="mx-4 lg:mx-7.5 my-6 lg:my-8.5 flex flex-col items-center justify-center rounded-2xl lg:rounded-xl gap-10 lg:gap-31 w-auto h-[500px] md:h-[700px] lg:h-[898px] bg-[url(/img/bg-1.png)] bg-cover bg-center z-10 px-4 text-center">
        <p className="text-white font-extrabold text-lg md:text-[24px] lg:text-[32px] max-w-[800px]">
          Производство экомебели из экологичных материалов с заботой о природе
        </p>
        <h1 className="text-white font-extrabold font-unbounded text-5xl md:text-7xl lg:text-[128px] leading-none">
          «Дакант» 
        </h1>
        <svg
          className="w-12 md:w-16 lg:w-[89px] h-auto"
          width="89"
          height="139"
          viewBox="0 0 89 139"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.72644 5.72644L41.3515 44.9142C43.1846 46.9306 46.3619 46.9106 48.1695 44.8713L82.8661 5.72644"
            stroke="#F8FAFC"
            strokeWidth="11.4528"
            strokeLinecap="round"
          />
          <path
            d="M5.72644 48.6904L41.3515 87.8782C43.1846 89.8946 46.3619 89.8746 48.1695 87.8353L82.8661 48.6904"
            stroke="white"
            strokeOpacity="0.8"
            strokeWidth="11.4528"
            strokeLinecap="round"
          />
          <path
            d="M5.72644 91.6544L41.3515 130.842C43.1846 132.859 46.3619 132.839 48.1695 130.799L82.8661 91.6544"
            stroke="white"
            strokeOpacity="0.6"
            strokeWidth="11.4528"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* ИСТОРИЯ СОЗДАНИЯ */}
      <div className="mx-5 lg:mx-7.5 flex flex-col w-auto gap-8 lg:gap-18.5 mt-8 lg:mt-0">
        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl text-center lg:text-left">
          История создания
        </h1>
        {/* flex-col для мобилок, flex-row для десктопа */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <Image 
            src="/img/mercedes.png" 
            alt="История компании" 
            width={764} 
            height={742} 
            className="w-full lg:w-[47.75rem] max-w-[500px] lg:max-w-none h-auto rounded-[20px] lg:rounded-[40px] object-cover" 
          />
          <p className="text-base md:text-xl lg:text-[28px] lg:w-1/2 leading-relaxed text-gray-800">
            Компания «Дакант» образована летом 2018 года в Самарской области.
            Изначально команда профессионалов организовывала процесс сбора,
            транспортирования и размещения отходов на лицензированных полигонах.
            В автопарке находилось большое количество современной спецтехники
            для качественной работы с твёрдыми коммунальными, крупногабаритными,
            строительными и промышленными отходами — всё выполнялось слаженно,
            оперативно и в соответствии с законодательными, санитарными и
            экологическими нормами. С этого года «Дакант» открывает новое
            направление — изготовление экомебели. Теперь накопленный опыт
            ответственного обращения с ресурсами мы направляем на создание
            чистой, безопасной мебели из экологичных материалов без химической
            обработки. Мягкая, но упругая посадка, натуральные ткани и
            продуманный дизайн — наш новый шаг к заботе о природе и вашем доме.
          </p>
        </div>
      </div>

      {/* ЛИЦЕНЗИЯ */}
      <div className="mx-5 lg:mx-7.5 flex flex-col items-center lg:items-start w-auto gap-8 lg:gap-13.75 mt-16 lg:mt-18.5 mb-24 lg:mb-46.5">
        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl text-center lg:text-left">
          Наша лицензия
        </h1>
        <Image 
          src="/img/license.png" 
          alt="Лицензия" 
          width={1819} 
          height={892} 
          className="w-full max-w-[1820px] h-auto object-contain rounded-2xl shadow-sm" 
        />
      </div>

      {/* ФУТЕР / ОГРОМНЫЙ ЛОГОТИП */}
      {/* flex-col для мобилок, чтобы текст не наезжал на картинку */}
      <div className="w-auto flex flex-col md:flex-row gap-6 md:gap-11.75 items-center justify-center px-4">
        <Image 
          src="/svg/logo2.svg" 
          alt="logo" 
          width={167} 
          height={187} 
          className="w-24 md:w-32 lg:w-[167px] h-auto" 
        />
        <h1 className="font-black font-unbounded text-5xl md:text-7xl lg:text-[6.6875rem] text-center">
          ДАКАНТ
        </h1>
      </div>
      
    </main>
  );
}