// components/onboarding/Slide.tsx
import React from "react";
import Image from "next/image";

export type SlideImage = { src: string; alt?: string };

type Props = {
    image: SlideImage;
    title: string;
    subtitle?: string;
    onAdvance?: () => void;
};

export default function Slide({ image, title, subtitle, onAdvance }: Props) {
    const isSvg = image.src.toLowerCase().endsWith(".svg");

    return (
        <div
            className="flex flex-col items-center text-center px-6 py-4 select-none flex-1"
            role={onAdvance ? "button" : undefined}
            tabIndex={onAdvance ? 0 : -1}
            onClick={onAdvance}
            onKeyDown={(e) => {
                if (!onAdvance) return;
                if (e.key === "Enter" || e.key === " ") onAdvance();
            }}
            style={{ cursor: onAdvance ? "pointer" : "default" }}
            title={onAdvance ? "Next" : undefined}
        >
            {/* Fixed image box */}
            <div className="mt-2 relative w-[180px] h-[180px] sm:w-[200px] sm:h-[200px]">
                {isSvg ? (
                    <img
                        src={image.src}
                        alt={image.alt || "Onboarding"}
                        className="absolute inset-0 w-full h-full object-contain"
                        draggable={false}
                    />
                ) : (
                    <Image
                        src={image.src}
                        alt={image.alt || "Onboarding"}
                        fill
                        sizes="200px"
                        priority
                        unoptimized
                        className="object-contain"
                        draggable={false}
                    />
                )}
            </div>

            {/* 🔒 Reserve a constant block for text so CTA never moves */}
            <div className="mt-8 min-h-[8.5rem] flex flex-col items-center justify-start">
                <h2 className="text-[28px] leading-8 font-semibold text-[#0B2346]">
                    {title}
                </h2>
                {subtitle && (
                    <p className="mt-3 text-gray-500 max-w-[28rem] leading-6">
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    );
}
