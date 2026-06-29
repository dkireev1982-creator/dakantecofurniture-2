"use client"
import Image from "next/image";

interface FabricCardProps{
    img: string;
    txt: string;
}

export default function FabricCard({
    img,
    txt,
}: FabricCardProps){
    return(
    <div className="w-100.5 h-100.5 flex flex-col gap-0 rounded-[55px]">
        <Image src={img} alt={txt} width={406} height={270} className="rounded-t-[55px]"/>
        <h1 className="rounded-b-[55px] bg-bg-dark w-full text-center py-8.5 font-semibold text-5xl text-white">{txt}</h1>
    </div>
    )
}