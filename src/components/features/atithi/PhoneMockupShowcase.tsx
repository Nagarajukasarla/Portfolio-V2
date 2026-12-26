import React, { useCallback, useEffect, useRef, useState } from "react";
import type { AtithiScreenItem } from "@/data/atithiApp";

interface PhoneMockupShowcaseProps {
    screens: AtithiScreenItem[];
    activeScreenId: string;
    onSelectScreen: (screenId: string) => void;
    floating?: boolean;
    variant?: "signup" | "tour";
    showTabs?: boolean;
    showCaption?: boolean;
}

const PhoneMockupShowcase: React.FC<PhoneMockupShowcaseProps> = ({
    screens,
    activeScreenId,
    onSelectScreen,
    floating = true,
    variant = "signup",
    showTabs = true,
    showCaption = true,
}) => {
    const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
    const [isDragging, setIsDragging] = useState(false);

    const trackRef = useRef<HTMLDivElement | null>(null);
    const activeIndex = Math.max(
        0,
        screens.findIndex((screen) => screen.id === activeScreenId)
    );
    const activeScreen = screens[activeIndex] ?? screens[0];

    const lastSyncedIdRef = useRef<string>(activeScreen?.id ?? "");
    const activeIndexRef = useRef<number>(activeIndex);
    activeIndexRef.current = activeIndex;

    const programmaticTargetIdxRef = useRef<number | null>(null);
    const programmaticTimerRef = useRef<number | null>(null);

    const dragStateRef = useRef({
        isDown: false,
        startX: 0,
        startScrollLeft: 0,
        moved: false,
    });

    const clearProgrammaticLock = useCallback(() => {
        programmaticTargetIdxRef.current = null;
        if (programmaticTimerRef.current !== null) {
            window.clearTimeout(programmaticTimerRef.current);
            programmaticTimerRef.current = null;
        }
    }, []);

    const scrollToSlideIndex = useCallback(
        (index: number, behavior: ScrollBehavior = "smooth") => {
            const track = trackRef.current;
            if (!track) return;
            const slideWidth = track.clientWidth;
            if (slideWidth <= 0) return;

            const targetLeft = index * slideWidth;
            if (Math.abs(track.scrollLeft - targetLeft) <= 2) {
                clearProgrammaticLock();
                return;
            }

            if (behavior === "smooth") {
                programmaticTargetIdxRef.current = index;
                if (programmaticTimerRef.current !== null) {
                    window.clearTimeout(programmaticTimerRef.current);
                }
                programmaticTimerRef.current = window.setTimeout(() => {
                    programmaticTargetIdxRef.current = null;
                    programmaticTimerRef.current = null;
                }, 700);
            } else {
                clearProgrammaticLock();
            }

            track.scrollTo({
                left: index * slideWidth,
                behavior,
            });
        },
        [clearProgrammaticLock]
    );

    // Sync carousel scroll position when activeScreenId is changed via external buttons or dots
    useEffect(() => {
        if (!activeScreen) return;
        const track = trackRef.current;
        if (!track) return;

        if (activeScreen.id !== lastSyncedIdRef.current) {
            lastSyncedIdRef.current = activeScreen.id;
            const slideWidth = track.clientWidth;
            if (
                slideWidth > 0 &&
                Math.abs(track.scrollLeft - activeIndex * slideWidth) > 8
            ) {
                scrollToSlideIndex(activeIndex, "smooth");
            }
        }
    }, [activeIndex, activeScreen, scrollToSlideIndex]);

    // Keep current slide aligned across responsive viewport resizes
    useEffect(() => {
        const track = trackRef.current;
        if (!track || typeof ResizeObserver === "undefined") return;

        const observer = new ResizeObserver(() => {
            const slideWidth = track.clientWidth;
            if (slideWidth > 0) {
                track.scrollTo({
                    left: activeIndexRef.current * slideWidth,
                    behavior: "auto",
                });
            }
        });

        observer.observe(track);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        return () => {
            clearProgrammaticLock();
        };
    }, [clearProgrammaticLock]);

    if (!activeScreen) {
        return null;
    }

    const isSignup = variant === "signup";

    const handleSelectByIndex = (index: number) => {
        const target = screens[index];
        if (!target) return;
        lastSyncedIdRef.current = target.id;
        onSelectScreen(target.id);
        scrollToSlideIndex(index, "smooth");
    };

    const handleTrackScroll = () => {
        const track = trackRef.current;
        if (!track) return;
        const slideWidth = track.clientWidth;
        if (slideWidth <= 0) return;

        const nearestIdx = Math.max(
            0,
            Math.min(
                screens.length - 1,
                Math.round(track.scrollLeft / slideWidth)
            )
        );

        if (programmaticTargetIdxRef.current !== null) {
            if (
                nearestIdx === programmaticTargetIdxRef.current &&
                Math.abs(track.scrollLeft - nearestIdx * slideWidth) < 4
            ) {
                clearProgrammaticLock();
            }
            return;
        }

        const nearestScreen = screens[nearestIdx];
        if (nearestScreen && nearestScreen.id !== activeScreen.id) {
            lastSyncedIdRef.current = nearestScreen.id;
            onSelectScreen(nearestScreen.id);
        }
    };

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.button !== 0) return;
        const track = trackRef.current;
        if (!track) return;

        clearProgrammaticLock();
        dragStateRef.current = {
            isDown: true,
            startX: e.clientX,
            startScrollLeft: track.scrollLeft,
            moved: false,
        };
        setIsDragging(true);
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!dragStateRef.current.isDown) return;
        const track = trackRef.current;
        if (!track) return;

        const dx = e.clientX - dragStateRef.current.startX;
        if (Math.abs(dx) > 3) {
            dragStateRef.current.moved = true;
        }
        track.scrollLeft = dragStateRef.current.startScrollLeft - dx;
    };

    const finishMouseDrag = () => {
        if (!dragStateRef.current.isDown) return;
        const didMove = dragStateRef.current.moved;
        dragStateRef.current.isDown = false;
        dragStateRef.current.moved = false;
        setIsDragging(false);

        if (!didMove) return;

        const track = trackRef.current;
        if (!track) return;
        const slideWidth = track.clientWidth;
        if (slideWidth <= 0) return;

        const targetIdx = Math.max(
            0,
            Math.min(
                screens.length - 1,
                Math.round(track.scrollLeft / slideWidth)
            )
        );
        handleSelectByIndex(targetIdx);
    };

    return (
        <div className="flex flex-col items-center w-full">
            {showTabs && (
                <div
                    role="tablist"
                    aria-label={
                        isSignup
                            ? "Atithi signup screen steps"
                            : "Atithi app feature screens"
                    }
                    className="inline-flex flex-wrap justify-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md shadow-lg mb-5 max-w-full"
                >
                    {screens.map((screen, index) => {
                        const isActive = screen.id === activeScreen.id;
                        return (
                            <button
                                key={screen.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => handleSelectByIndex(index)}
                                className={`px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap ${
                                    isActive
                                        ? "bg-[#4F46E5] text-white shadow-[0_6px_20px_-4px_rgba(79,70,229,0.75)]"
                                        : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                                }`}
                            >
                                {screen.tabLabel}
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Realistic 3D-tilted hardware phone swipeable carousel directly on dark canvas */}
            <div
                className={`relative flex justify-center items-center w-full ${
                    isSignup
                        ? "max-w-[330px] sm:max-w-[390px] lg:max-w-[420px]"
                        : "max-w-[320px] sm:max-w-[360px] lg:max-w-[385px]"
                }`}
            >
                {/* Layered Indigo + Teal ambient depth aura behind tilted phone */}
                <div
                    aria-hidden="true"
                    className="absolute inset-4 rounded-full bg-[radial-gradient(circle_at_38%_35%,rgba(79,70,229,0.5),transparent_58%),radial-gradient(circle_at_68%_72%,rgba(45,212,191,0.28),transparent_55%)] blur-3xl pointer-events-none"
                />
                <div
                    aria-hidden="true"
                    className="absolute w-[82%] aspect-square rounded-full border border-indigo-400/15 bg-gradient-to-tr from-[#4F46E5]/10 via-transparent to-teal-400/10 pointer-events-none"
                />

                {/* Soft non-clipping ground shadow beneath tilted phone */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-[58%] h-9 rounded-full bg-black/60 blur-xl"
                />

                {/* Carousel Viewport + Floating Pop-out UI Chips */}
                <div
                    className={`relative aspect-[3/4] ${
                        isSignup
                            ? "w-[290px] sm:w-[340px] lg:w-[368px]"
                            : "w-[276px] sm:w-[320px] lg:w-[345px]"
                    } ${floating ? "animate-float-phone" : ""}`}
                >
                    {/* Horizontal Scroll-Snap Carousel Track (vertical swipes always scroll the parent page) */}
                    <div
                        ref={trackRef}
                        role="region"
                        aria-roledescription="carousel"
                        aria-label={
                            isSignup
                                ? "Atithi signup screens carousel"
                                : "Atithi feature screens carousel"
                        }
                        onScroll={handleTrackScroll}
                        onTouchStart={clearProgrammaticLock}
                        onWheel={clearProgrammaticLock}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={finishMouseDrag}
                        onMouseLeave={finishMouseDrag}
                        style={{ touchAction: "pan-x pan-y pinch-zoom" }}
                        className={`w-full h-full flex overflow-x-auto overflow-y-hidden overscroll-y-auto no-scrollbar select-none cursor-grab active:cursor-grabbing ${
                            isDragging
                                ? "snap-none"
                                : "snap-x snap-mandatory"
                        }`}
                    >
                        {screens.map((screen) => {
                            const hasError = Boolean(failedImages[screen.id]);

                            return (
                                <div
                                    key={screen.id}
                                    className="w-full h-full shrink-0 snap-center snap-always flex items-center justify-center"
                                >
                                    {hasError ? (
                                        <div className="flex flex-col items-center justify-center text-center p-6 rounded-3xl border border-white/15 bg-slate-900/90 text-white w-[78%] h-[85%]">
                                            <div className="w-12 h-12 rounded-2xl bg-[#4F46E5] flex items-center justify-center mb-3 shadow-lg shadow-indigo-500/30">
                                                <span className="font-bold text-lg">
                                                    A
                                                </span>
                                            </div>
                                            <p className="font-semibold text-sm">
                                                {screen.title}
                                            </p>
                                            <p className="text-xs text-slate-400 mt-1">
                                                {screen.caption}
                                            </p>
                                        </div>
                                    ) : (
                                        <img
                                            src={screen.image}
                                            alt={screen.alt}
                                            draggable={false}
                                            loading={
                                                isSignup ? "eager" : "lazy"
                                            }
                                            onError={() =>
                                                setFailedImages((prev) => ({
                                                    ...prev,
                                                    [screen.id]: true,
                                                }))
                                            }
                                            className="w-full h-full object-contain select-none"
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Subtle floating cards popping out along the tilted phone edges */}
                    {activeScreen.floatingBadges && (
                        <>
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-1 sm:-right-4 top-[14%] z-20 rounded-2xl border border-indigo-400/35 bg-[#0f1624]/85 backdrop-blur-md px-3 py-2 shadow-[0_12px_28px_rgba(0,0,0,0.5)] transition-all duration-300"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-teal-400 shrink-0" />
                                    <div>
                                        <p className="text-[10px] text-slate-300 leading-none">
                                            {
                                                activeScreen.floatingBadges
                                                    .topRight.label
                                            }
                                        </p>
                                        <p className="text-xs font-bold text-white mt-0.5 leading-none">
                                            {
                                                activeScreen.floatingBadges
                                                    .topRight.value
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -left-1 sm:-left-4 bottom-[18%] z-20 rounded-2xl border border-teal-400/30 bg-[#0f1624]/85 backdrop-blur-md px-3 py-2 shadow-[0_12px_28px_rgba(0,0,0,0.5)] transition-all duration-300"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-[#4F46E5] ring-2 ring-indigo-400/40 shrink-0" />
                                    <div>
                                        <p className="text-[10px] text-slate-300 leading-none">
                                            {
                                                activeScreen.floatingBadges
                                                    .bottomLeft.label
                                            }
                                        </p>
                                        <p className="text-xs font-bold text-teal-300 mt-0.5 leading-none">
                                            {
                                                activeScreen.floatingBadges
                                                    .bottomLeft.value
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Carousel Pagination Dots Below Picture */}
            {screens.length > 1 && (
                <div
                    className="flex items-center justify-center gap-1 mt-2 mb-1"
                    role="group"
                    aria-label="Slide pagination"
                >
                    {screens.map((screen, index) => {
                        const isActive = screen.id === activeScreen.id;
                        return (
                            <button
                                key={screen.id}
                                type="button"
                                onClick={() => handleSelectByIndex(index)}
                                aria-label={`Slide ${index + 1}: ${screen.tabLabel}`}
                                aria-pressed={isActive}
                                className="p-1.5 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                            >
                                <span
                                    className={`block h-2 rounded-full transition-all duration-300 ${
                                        isActive
                                            ? "w-6 bg-gradient-to-r from-[#4F46E5] to-teal-400 shadow-[0_0_12px_rgba(79,70,229,0.75)]"
                                            : "w-2 bg-white/30 hover:bg-white/60"
                                    }`}
                                />
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Caption underneath dots */}
            {showCaption && (
                <div className="mt-1.5 text-center max-w-[300px] sm:max-w-[340px]">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-400/25 mb-1.5">
                        {activeScreen.badge}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {activeScreen.caption}
                    </p>
                </div>
            )}
        </div>
    );
};

export default PhoneMockupShowcase;
