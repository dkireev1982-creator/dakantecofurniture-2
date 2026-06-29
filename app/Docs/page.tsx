"use client"

import Image from "next/image"
import Header from "../components/Header"
import DocumentCard from "../components/DocumentCard"

export default function Docs() {
    return(
        // Адаптивные отступы главного контейнера и min-h-screen, чтобы футер не прыгал
        <main className="w-full lg:w-auto mx-0 lg:mx-7.5 flex flex-col gap-10 lg:gap-25.5 bg-FB pb-12 lg:pb-19.25 rounded-t-[30px] lg:rounded-t-[60px] relative overflow-hidden mt-4 lg:mt-7.5 min-h-screen">
            <Header />
            
            {/* Прячем декоративные линии на экранах меньше lg */}
            <Image
                src="/svg/bg-lines2.svg"
                alt="bg-lines"
                width={1573}
                height={3415}
                className="hidden lg:block w-393.25 h-auto absolute left-47.75 top-55.5 z-0"
            />
            
            {/* Адаптивная сетка: 1 колонка на мобилках, 2 колонки на lg */}
            {/* Уменьшили gap-18.25 до gap-6 на мобилках */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 xl:gap-18.25 z-10 px-4 lg:px-7.5 mb-10 lg:mb-0">
                <DocumentCard
                    title="Сертификат"
                    description="Подтверждает, что при производстве экомебели не используются химические обработки и токсичные вещества"
                    fileUrl="/docs/certificate.pdf"
                />
                <DocumentCard
                    title="Декларация"
                    description="Гарантирует, что эко-вельвет и комбинированные материалы безопасны для здоровья и природы"
                    fileUrl="/docs/declaration.pdf"
                />
                <DocumentCard
                    title="Паспорт"
                    description="Содержит информацию о составе тканей, упругости посадки и долговечности изделий"
                    fileUrl="/docs/passport.pdf"
                />
                <DocumentCard
                    title="Свидетельство"
                    description="Подтверждает ответственный подход «Дакант» к переработке и минимальному воздействию на природу"
                    fileUrl="/docs/certificate-recycle.pdf"
                />
            </div>
        </main>
    )
}