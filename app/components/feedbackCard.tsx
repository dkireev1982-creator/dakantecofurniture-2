"use client"

import Image from "next/image"

interface FeedbackCardProps{
    title: string;
    description: string;
    img: string;
    name: string;
    country: string;
}

export default function FeedbackCard({
    title,
    description,
    img,
    name,
    country
}: FeedbackCardProps) {
    return(
        <div className="w-[85vw] max-w-[340px] sm:max-w-[400px] lg:max-w-none lg:w-fit h-fit p-6 lg:px-8.75 lg:py-17.5 flex flex-col lg:flex-row gap-8 lg:gap-13.5 border-2 border-[#E5E7EB] bg-white shadow-[2px_8px_16px_#C2C6D00F] rounded-3xl lg:rounded-[35px]">
            
            {/* Текстовая часть */}
            <div className="flex flex-col gap-4 lg:gap-6 w-full lg:max-w-150">
                <h1 className="font-semibold text-2xl lg:text-4xl text-[#374151]">
                    {title}
                </h1>
                <p className="font-semibold text-base lg:text-xl text-[#2E363E]">
                    {description}
                </p>
                <p className="text-sm text-main-green underline decoration-dotted decoration-main-green cursor-pointer underline-offset-6">
                    Читать отзыв полностью
                </p>
            </div>

            {/* Блок с автором */}
            {/* shrink-0 не дает этому блоку сплющиваться, если текст слишком длинный */}
            <div className="flex flex-col gap-4 lg:gap-7.5 items-center shrink-0">
                <Image 
                    src={img} 
                    alt={name} 
                    width={210} 
                    height={246} 
                    // На мобилках делаем картинку меньше и квадратнее, на ПК возвращаем твои размеры
                    className="rounded-full w-28 h-28 lg:w-[210px] lg:h-[246px] object-cover" 
                />
                <div className="flex flex-col gap-1 lg:gap-1.5 items-center">
                    <h3 className="font-semibold text-lg lg:text-xl text-[#2E363E]">
                        {name}
                    </h3>
                    <p className="text-sm lg:text-base/[170%] text-center text-[#9CA3AF]">
                        {country}
                    </p>
                </div>
            </div>
            
        </div>
    )
}