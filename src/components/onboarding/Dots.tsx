// components/onboarding/Dots.tsx
import React from "react";

type Props = {
    total: number;
    active: number;
    onSelect: (i: number) => void;
};

export default function Dots({ total, active, onSelect }: Props) {
    return (
        <div className="flex items-center justify-center gap-3 mt-6">
            {Array.from({ length: total }).map((_, i) => {
                const isActive = i === active;
                return (
                    <button
                        key={i}
                        type="button"
                        onClick={() => onSelect(i)}
                        aria-label={`Go to slide ${i + 1}`}
                        className={[
                            "transition-all duration-300 rounded-full cursor-pointer focus:outline-none",
                            "hover:scale-125 active:scale-110",
                            isActive
                                ? "bg-[#0B2346] w-4 h-4"
                                : "bg-gray-300 w-3 h-3 hover:bg-gray-400",
                        ].join(" ")}
                    />
                );
            })}
        </div>
    );
}
