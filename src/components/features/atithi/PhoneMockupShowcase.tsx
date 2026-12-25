import React, { useState } from "react";
import type { AtithiScreenItem } from "@/data/atithiApp";

interface PhoneMockupShowcaseProps {
    screens: AtithiScreenItem[];
    activeScreenId: string;
    onSelectScreen: (screenId: string) => void;
    floating?: boolean;
    variant?: "signup" | "tour";
    showTabs?: boolean;
}

const PhoneMockupShowcase: React.FC<PhoneMockupShowcaseProps> = ({
    screens,
    activeScreenId,
    onSelectScreen,
    floating = true,
    variant = "signup",
    showTabs = true,
}) => {
    const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

    const activeScreen =
        screens.find((screen) => screen.id === activeScreenId) ?? screens[0];

    if (!activeScreen) {
        return null;
    }

    const isSignup = variant === "signup";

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
                    {screens.map((screen) => {
                        const isActive = screen.id === activeScreen.id;
                        return (
                            <button
                                key={screen.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => onSelectScreen(screen.id)}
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

            {/* Realistic 3D-tilted hardware phone render directly on dark canvas */}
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

                {/* Tilted Phone Stack + Floating Pop-out UI Chips */}
                <div
                    className={`relative aspect-[3/4] ${
                        isSignup
                            ? "w-[290px] sm:w-[340px] lg:w-[368px]"
                            : "w-[276px] sm:w-[320px] lg:w-[345px]"
                    } ${floating ? "animate-float-phone" : ""}`}
                >
                    {screens.map((screen) => {
                        const isActive = screen.id === activeScreen.id;
                        const hasError = Boolean(failedImages[screen.id]);

                        return (
                            <div
                                key={screen.id}
                                aria-hidden={!isActive}
                                className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
                                    isActive
                                        ? "opacity-100 scale-100 z-10"
                                        : "opacity-0 scale-[0.96] pointer-events-none z-0"
                                }`}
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
                                        loading={isSignup ? "eager" : "lazy"}
                                        onError={() =>
                                            setFailedImages((prev) => ({
                                                ...prev,
                                                [screen.id]: true,
                                            }))
                                        }
                                        className="w-full h-full object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)] select-none"
                                    />
                                )}
                            </div>
                        );
                    })}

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

            {/* Caption underneath phone mockup */}
            <div className="mt-3 text-center max-w-[300px] sm:max-w-[340px]">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-400/25 mb-1.5">
                    {activeScreen.badge}
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {activeScreen.caption}
                </p>
            </div>
        </div>
    );
};

export default PhoneMockupShowcase;
