"use client"

import Image from "next/image"

interface DocumentCardProps {
    title: string;
    description: string;
    fileUrl: string;
}

export default function DocumentCard({
    title,
    description,
    fileUrl
}: DocumentCardProps) {
    return(
        <a 
            href={fileUrl}
            rel="noopener noreferrer"
            download
            className="flex w-full h-full p-6 lg:p-12.25 bg-white rounded-3xl lg:rounded-4xl border border-[#e3e5e5] cursor-pointer hover:border-main-green duration-500 ease hover:shadow-[0_0_6px] hover:shadow-main-green active:scale-99 block"
        >
            <div className="flex flex-col sm:flex-row w-full h-fit gap-5 lg:gap-27 pb-4 lg:pb-20">
                
                {/* Разделитель: Уменьшили правый отступ на планшетах (sm:pr-5 вместо sm:pr-9) */}
                <div className="flex border-b sm:border-b-0 sm:border-r border-[#e3e5e5] pb-5 sm:pb-0 sm:pr-5 lg:pr-9 w-full sm:w-fit h-fit shrink-0">
                    
                    {/* Иконка: Сделали компактной на мобилках (p-3), но большой на десктопе (lg:p-5.5) */}
                    <div className="w-fit h-fit bg-main-green rounded-xl lg:rounded-2xl p-3 lg:p-5.5 shrink-0 flex items-center justify-center">
                        <Image 
                            src="/svg/location.svg" 
                            alt="location" 
                            width={50} 
                            height={50} 
                            className="w-7 lg:w-12.5 h-auto shrink-0" 
                        />
                    </div>
                </div>

                {/* ТЕКСТ: Добавили flex-1 и min-w-0. Это заставит текст адекватно переноситься! */}
                {/* Также чуть уменьшили шрифты для планшетов */}
                <div className="flex flex-col gap-2 lg:gap-3.75 flex-1 min-w-0">
                    <h1 className="font-semibold text-xl lg:text-3xl text-[#202325] break-words">
                        {title}
                    </h1>
                    <p className="text-sm lg:text-xl text-[#72777A] break-words">
                        {description}
                    </p>
                </div>
            </div>
        </a>
    )
}