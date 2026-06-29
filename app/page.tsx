import Image from "next/image";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import { PRODUCTS } from "./data/products";
import Carousel from "./components/Swiper";
import FabricCard from "./components/FabricCard";
import FeedbackCard from "./components/feedbackCard";

export default function Home() {
  const fabricSlides = [
    <FabricCard key="1" img="/img/liotsel.png" txt="Лиоцелл" />,
    <FabricCard key="2" img="/img/tensel.png" txt="Тенсел" />,
    <FabricCard key="3" img="/img/microshelk.png" txt="Микрошелк" />,
    <FabricCard key="4" img="/img/recicling.png" txt="Рециклинг" />,
    <FabricCard key="5" img="/img/liotsel.png" txt="Лиоцелл" />,
    <FabricCard key="6" img="/img/tensel.png" txt="Тенсел" />,
    <FabricCard key="7" img="/img/microshelk.png" txt="Микрошелк" />,
    <FabricCard key="8" img="/img/recicling.png" txt="Рециклинг" />
  ]

  const FeedbackSlides = [
    <FeedbackCard
      key="1"
      title="За 3 месяца использования ЭКО Мебель перестал хотеть спать днём"
      description="Раньше после обеда валился с ног, а теперь бодрость до вечера. И никакого утреннего разбития — материалы гипоаллергенные и свежие»."
      img="/img/face.jpg"
      name="Кирилл Штеп"
      country="Тольятти"
    />,
    <FeedbackCard
      key="2"
      title="За 3 месяца использования ЭКО Мебель перестал хотеть спать днём"
      description="Раньше после обеда валился с ног, а теперь бодрость до вечера. И никакого утреннего разбития — материалы гипоаллергенные и свежие»."
      img="/img/face.jpg"
      name="Кирилл Штеп"
      country="Тольятти"
    />,
    <FeedbackCard
      key="3"
      title="За 3 месяца использования ЭКО Мебель перестал хотеть спать днём"
      description="Раньше после обеда валился с ног, а теперь бодрость до вечера. И никакого утреннего разбития — материалы гипоаллергенные и свежие»."
      img="/img/face.jpg"
      name="Кирилл Штеп"
      country="Тольятти"
    />,
    <FeedbackCard
      key="4"
      title="За 3 месяца использования ЭКО Мебель перестал хотеть спать днём"
      description="Раньше после обеда валился с ног, а теперь бодрость до вечера. И никакого утреннего разбития — материалы гипоаллергенные и свежие»."
      img="/img/face.jpg"
      name="Кирилл Штеп"
      country="Тольятти"
    />,
  ]

  return (
    <div className="flex flex-col flex-1 items-center bg-white overflow-x-hidden">
      {/* ================= MAIN SECTION ================= */}
      <main className="w-full lg:w-auto mx-0 lg:mx-7.5 flex flex-col gap-10 lg:gap-25.5 bg-FB pb-12 lg:pb-19.25 rounded-t-[30px] lg:rounded-t-[60px] relative overflow-hidden mt-4 lg:mt-7.5">
        <Header />
        
        {/* Фоновые линии - скрываем на мобилках, чтобы не мешали */}
        <Image
          src="/svg/bg-lines.svg"
          alt="bg-lines"
          width={1265}
          height={1113}
          className="hidden lg:block w-316.25 h-auto absolute left-200.25 top-40 z-0"
        />
        
        <div className="w-full flex flex-col lg:flex-row gap-8 lg:gap-7 items-center justify-between px-5 lg:px-0 relative z-10">
          <div className="w-full lg:w-fit max-w-full lg:max-w-252.5 h-fit flex flex-col gap-5 lg:gap-5.5 lg:ml-11.25">
            <h1 className="font-semibold text-3xl md:text-4xl lg:text-5xl leading-tight">
              <span className="text-main-green font-bold text-4xl md:text-5xl lg:text-[58px] block lg:inline">
                Ваша экологичность
              </span>{" "}
              <br className="hidden lg:block"/> — наш главный рецепт
            </h1>
            <p className="font-semibold text-lg md:text-xl lg:text-[33px] leading-snug">
              Авторская эко-мебель с доставкой. <br className="hidden lg:block"/> Безопасные и продуманные
              решения, которые сохраняют ваше здоровье, экономят пространство и
              наполняют дом уютом каждый день.
            </p>
            <button className="w-full md:w-fit font-semibold text-xl lg:text-[33px] text-white bg-bg-dark py-4 lg:py-7.5 px-8 lg:px-17.5 rounded-2xl lg:rounded-[30px] cursor-pointer hover:bg-black duration-300 transition-colors active:scale-95 mt-2 lg:mt-0">
              Выбрать модель
            </button>
          </div>
          
          <Image
            src="/img/sketching-furniture.png"
            alt="furniture sketch"
            width={807}
            height={725}
            className="w-full max-w-[400px] lg:max-w-none lg:w-201.75 h-auto mt-6 lg:mt-0"
          />
        </div>
      </main>

      {/* ================= SECOND SECTION (Наша работа) ================= */}
      <div className="flex flex-col gap-6 lg:gap-11.25 mx-5 lg:mx-7.5 w-full lg:w-auto h-fit mt-12 lg:mt-12 mb-16 lg:mb-20.75 max-w-[1600px]">
        <h1 className="w-fit py-3 px-6 lg:py-5 lg:px-13.5 border-2 lg:border-3 border-bg-dark rounded-2xl lg:rounded-[40px] font-russo font-normal text-2xl lg:text-[40px]">
          Наша работа
        </h1>
        <h2 className="font-bold text-bg-dark text-2xl md:text-3xl lg:text-[40px] leading-tight">
          Мы производим более качественную мебель, чем вы думаете...
        </h2>
        
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-4.5">
          
          {/* Карточка 1 */}
          <div className="w-full h-auto min-h-[340px] xl:h-102 overflow-hidden bg-FB rounded-3xl xl:rounded-[34px] flex flex-col relative group">
            {/* На lg отступ 180px, на xl - 330px */}
            <div className="p-6 lg:p-8 xl:pt-9.75 xl:pl-10.75 lg:pr-[180px] xl:pr-[330px] flex flex-col gap-3 xl:gap-4.5 z-10 flex-1">
              <h1 className="font-bold text-2xl lg:text-3xl xl:text-4xl">
                Проектирование и<br className="hidden xl:block"/> 3D-моделирование
              </h1>
              <p className="text-bg-dark text-base md:text-lg xl:text-[26px]/[100%]">
                Создаем точную модель будущего изделия. Визуализируем текстуры
                натурального дерева, чтобы вы видели мебель в интерьере до начала
                производства.
              </p>
            </div>
            {/* Картинка: на lg - 180px, на xl - 311px */}
            <Image 
              src="/img/top-view.png" 
              alt="top view" 
              width={311} 
              height={228} 
              className="w-[180px] sm:w-[220px] lg:w-[180px] xl:w-[311px] h-auto object-contain object-bottom self-end mt-auto lg:absolute lg:right-0 lg:bottom-0 z-0 select-none" 
            />
          </div>
          
          {/* Карточка 2 */}
          <div className="w-full h-auto min-h-[340px] xl:h-102 overflow-hidden bg-FB rounded-3xl xl:rounded-[34px] flex flex-col relative group">
            <div className="p-6 lg:p-8 xl:pt-9.75 xl:pl-10.75 lg:pr-[180px] xl:pr-[350px] flex flex-col gap-3 xl:gap-4.5 z-10 flex-1">
              <h1 className="font-bold text-2xl lg:text-3xl xl:text-4xl">
                Выбор экологичных<br className="hidden xl:block"/> материалов
              </h1>
              <p className="text-bg-dark text-base md:text-lg xl:text-[26px]/[100%]">
                Подбираем безопасные и сертифицированные материалы. Заботимся о вашем здоровье и окружающей среде.
              </p>
            </div>
            <Image 
              src="/img/wooden-house.png" 
              alt="wooden house" 
              width={325} 
              height={356} 
              className="w-[140px] sm:w-[180px] lg:w-[180px] xl:w-[325px] h-auto object-contain object-bottom self-end mt-auto lg:absolute lg:right-0 lg:bottom-0 z-0 select-none" 
            />
          </div>
          
          {/* Карточка 3 */}
          <div className="w-full h-auto min-h-[340px] xl:h-102 overflow-hidden bg-FB rounded-3xl xl:rounded-[34px] flex flex-col relative group">
            <div className="p-6 lg:p-8 xl:pt-9.75 xl:pl-10.75 lg:pr-[160px] xl:pr-[280px] flex flex-col gap-3 xl:gap-4.5 z-10 flex-1">
              <h1 className="font-bold text-2xl lg:text-3xl xl:text-4xl">
                Производство и контроль
              </h1>
              <p className="text-bg-dark text-base md:text-lg xl:text-[26px]/[100%]">
                Изготавливаем мебель на современном оборудовании с сохранением ручной подгонки деталей. Строгий контроль качества на каждом этапе сборки.
              </p>
            </div>
            <Image 
              src="/img/chainsaw.png" 
              alt="chainsaw" 
              width={253} 
              height={249} 
              className="w-[150px] sm:w-[180px] lg:w-[160px] xl:w-[253px] h-auto object-contain object-bottom self-end mt-auto lg:absolute lg:right-0 lg:bottom-0 z-0 select-none" 
            />
          </div>
          
          {/* Карточка 4 */}
          <div className="w-full h-auto min-h-[340px] xl:h-102 overflow-hidden bg-FB rounded-3xl xl:rounded-[34px] flex flex-col relative group">
            <div className="p-6 lg:p-8 xl:pt-9.75 xl:pl-10.75 lg:pr-[140px] xl:pr-[200px] flex flex-col gap-3 xl:gap-4.5 z-10 flex-1">
              <h1 className="font-bold text-2xl lg:text-3xl xl:text-4xl">
                Финишная отделка и упаковка
              </h1>
              <p className="text-bg-dark text-base md:text-lg xl:text-[26px]/[100%]">
                Наносим финишные покрытия на водной основе, шлифуем до идеальной гладкости. Упаковываем мебель в экологичную упаковку для безопасной доставки.
              </p>
            </div>
            <Image 
              src="/img/bar-stool.png" 
              alt="bar stool" 
              width={171} 
              height={228} 
              className="w-[100px] sm:w-[130px] lg:w-[120px] xl:w-[171px] h-auto object-contain object-bottom self-end mt-auto mr-4 lg:mr-0 lg:absolute lg:right-4 lg:bottom-0 z-0 select-none" 
            />
          </div>
          
        </div>
      </div>

      {/* ================= THIRD SECTION (Хит продаж) ================= */}
      <section className="w-full px-5 lg:px-7.5 mb-20 lg:mb-42.75 max-w-[1600px]">
        <h1 className="text-4xl lg:text-[64px] font-regular mb-8 lg:mb-12 font-russo">
          Хит продаж
        </h1>
        
        {/* ИСПРАВЛЕНИЕ: Заменили lg:grid-cols-3 на xl:grid-cols-3 */}
        {/* Теперь 3 колонки включаются только на нормальных мониторах (от 1280px) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-10 justify-items-center xl:justify-items-stretch">
            <ProductCard product={PRODUCTS[0]} />
            <ProductCard product={PRODUCTS[1]} />
            <ProductCard product={PRODUCTS[2]} />
        </div>
      </section>

      {/* ================= FOURTH SECTION (Ткани) ================= */}
      <section className="w-full flex flex-col gap-10 lg:gap-[171px] px-5 lg:px-7.5 ">
        <div className="flex flex-col lg:flex-row w-full justify-between items-start lg:items-center gap-4 lg:gap-0">
          <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl">
            Экологичные ткани 
          </h1>
          <h2 className="font-semibold text-lg lg:text-[36px] text-[#5a5a5a] lg:text-right">
            Экомебель — это чистота, комфорт и <br className="hidden md:block" /> ответственный выбор.
          </h2>
        </div>
        <Carousel
          slides={fabricSlides}
          buttonPosition="left"
          buttonTheme="dark"
        />
      </section>

      {/* ================= FIFTH SECTION (Отзывы) ================= */}
      <section className="w-full flex flex-col gap-10 lg:gap-21.25 items-center mt-24 lg:mt-[188px] mb-20 lg:mb-[93px]">
        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl text-center">
          Отзывы клиентов 
        </h1>
        <div className="w-full">
          <Carousel
            slides={FeedbackSlides}
            buttonPosition="center"
            buttonTheme="light"
          />
        </div>
      </section>
      
    </div>
  );
}