// components/onboarding/Carousel.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import Dots from "./Dots";
import Slide, { SlideImage } from "./Slide";

export type SlideItem = { image: SlideImage; title: string; subtitle?: string };

type Props = {
    slides: SlideItem[];
    autoMs?: number;
    onStart?: () => void;
    startText?: string;
};

export default function Carousel({
    slides,
    autoMs = 5000,
    onStart,
    startText = "Get started",
}: Props) {
    const [active, setActive] = useState(0);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const pauseRef = useRef(false);

    const goNext = () => setActive((a) => (a + 1) % slides.length);
    const goPrev = () => setActive((a) => (a - 1 + slides.length) % slides.length);

    const clearTimer = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    useEffect(() => {
        clearTimer();
        intervalRef.current = setInterval(() => {
            if (!pauseRef.current) goNext();
        }, autoMs);
        return clearTimer;
    }, [autoMs, slides.length]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") goNext();
            if (e.key === "ArrowLeft") goPrev();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [slides.length]);

    const current = useMemo(() => slides[active], [slides, active]);

    return (
        // Fixed-height carousel; bottom row (dots + CTA) stays put.
        <div
            className="grid min-h-[36rem] h-[36rem] grid-rows-[1fr,auto]"
            onMouseEnter={() => (pauseRef.current = true)}
            onMouseLeave={() => (pauseRef.current = false)}
            onFocus={() => (pauseRef.current = true)}
            onBlur={() => (pauseRef.current = false)}
        >
            {/* Top (flexes) */}
            <Slide
                image={current.image}
                title={current.title}
                subtitle={current.subtitle}
                onAdvance={goNext}
            />

            {/* Bottom (fixed) */}
            <div className="pt-4">
                <Dots total={slides.length} active={active} onSelect={setActive} />
                {onStart && (
                    <button
                        className="mt-10 w-full rounded-full py-3 bg-[#0B2346] text-white font-medium hover:bg-[#1b3773] active:bg-[#09203a] focus:outline-none focus:ring-2 focus:ring-[#0B2346]/40 transition cursor-pointer"
                        onClick={onStart}
                    >
                        {startText}
                    </button>
                )}
            </div>
        </div>
    );
}
