import React, { useEffect, useRef, useState } from "react";
import PhoneMockupShowcase from "@/components/features/atithi/PhoneMockupShowcase";
import { useNavigation } from "@/context/NavigationContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
    APP_TOUR_SCREENS,
    ATITHI_CONTACT_PHONE_DISPLAY,
    ATITHI_CONTACT_PHONE_TEL,
    ATITHI_DOWNLOAD_URL,
    ATITHI_FEATURES,
    ATITHI_ONBOARDING_STEPS,
    ATITHI_PLANS,
    ATITHI_STATS,
    SIGNUP_SCREENS,
    type AtithiFeatureIconKey,
} from "@/data/atithiApp";

const FeatureIcon: React.FC<{ icon: AtithiFeatureIconKey }> = ({ icon }) => {
    switch (icon) {
        case "residents":
            return (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="w-5 h-5"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                </svg>
            );
        case "daily":
            return (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="w-5 h-5"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                </svg>
            );
        case "rooms":
            return (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="w-5 h-5"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0h6"
                    />
                </svg>
            );
        case "onboarding":
            return (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="w-5 h-5"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                </svg>
            );
        case "payments":
            return (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="w-5 h-5"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                </svg>
            );
        case "qr":
            return (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="w-5 h-5"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                    />
                </svg>
            );
    }
};

const DownloadIcon: React.FC<{ className?: string }> = ({
    className = "w-5 h-5",
}) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className={className}
        aria-hidden="true"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3"
        />
    </svg>
);

const PhoneIcon: React.FC<{ className?: string }> = ({
    className = "w-4 h-4",
}) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className={className}
        aria-hidden="true"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
    </svg>
);

const CopyIcon: React.FC<{ copied: boolean }> = ({ copied }) =>
    copied ? (
        <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4 text-teal-300"
            aria-hidden="true"
        >
            <path
                fillRule="evenodd"
                d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                clipRule="evenodd"
            />
        </svg>
    ) : (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="w-4 h-4"
            aria-hidden="true"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
        </svg>
    );

interface RevealItemProps {
    children: React.ReactNode;
    delayMs?: number;
    className?: string;
}

const RevealItem: React.FC<RevealItemProps> = ({
    children,
    delayMs = 0,
    className = "",
}) => {
    const { ref, isVisible } = useScrollReveal();

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delayMs}ms` }}
            className={`${isVisible ? "reveal-visible" : "reveal-hidden"} ${className}`}
        >
            {children}
        </div>
    );
};

interface DownloadCtaButtonProps {
    onPlaceholderClick: () => void;
    compact?: boolean;
    fullWidthOnMobile?: boolean;
}

const DownloadCtaButton: React.FC<DownloadCtaButtonProps> = ({
    onPlaceholderClick,
    compact = false,
    fullWidthOnMobile = true,
}) => {
    const hasDownloadUrl = ATITHI_DOWNLOAD_URL.trim().length > 0;
    const sizeClasses = compact
        ? "min-h-[44px] px-4 py-2 text-sm"
        : "min-h-[54px] px-7 py-3.5 text-base";
    const widthClasses = fullWidthOnMobile ? "w-full sm:w-auto" : "";

    const content = (
        <>
            <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#4F46E5] via-purple-500 to-pink-500 animate-shimmer-border"
            />
            <span
                aria-hidden="true"
                className="absolute inset-[1.5px] rounded-full bg-[#0f1624]/92 group-hover:bg-[#131d33]/90 transition-colors duration-300"
            />
            <span
                aria-hidden="true"
                className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#4F46E5]/35 via-purple-500/35 to-pink-500/35 blur-lg opacity-65 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 flex items-center justify-center gap-2.5 text-white font-semibold tracking-wide">
                <DownloadIcon className={compact ? "w-4 h-4" : "w-5 h-5"} />
                <span>
                    {compact ? "Download APK" : "Download Atithi App (APK)"}
                </span>
            </span>
        </>
    );

    const sharedClasses = `group relative inline-flex items-center justify-center rounded-full overflow-visible transition-transform duration-200 active:scale-[0.98] cursor-pointer ${sizeClasses} ${widthClasses}`;

    if (hasDownloadUrl) {
        return (
            <a
                href={ATITHI_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={sharedClasses}
            >
                {content}
            </a>
        );
    }

    return (
        <button
            type="button"
            onClick={onPlaceholderClick}
            className={sharedClasses}
        >
            {content}
        </button>
    );
};

interface DirectCallCardProps {
    copied: boolean;
    onCopyPhone: () => void;
    centered?: boolean;
}

const DirectCallCard: React.FC<DirectCallCardProps> = ({
    copied,
    onCopyPhone,
    centered = false,
}) => {
    return (
        <div
            className={`rounded-2xl border border-teal-400/20 bg-teal-400/[0.06] px-4 py-3.5 ${
                centered ? "text-center" : ""
            }`}
        >
            <p className="text-xs sm:text-sm text-slate-200 mb-2">
                Have questions or want a live demo? You can call me directly:
            </p>
            <div
                className={`flex flex-wrap items-center gap-2.5 ${
                    centered ? "justify-center" : "justify-start"
                }`}
            >
                <a
                    href={ATITHI_CONTACT_PHONE_TEL}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-400/15 hover:bg-teal-400/25 border border-teal-300/30 text-teal-300 font-semibold text-base sm:text-lg transition-colors"
                >
                    <PhoneIcon className="w-4 h-4 text-teal-300 shrink-0" />
                    <span>{ATITHI_CONTACT_PHONE_DISPLAY}</span>
                </a>
                <button
                    type="button"
                    onClick={onCopyPhone}
                    aria-label="Copy phone number 9876543210"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
                >
                    <CopyIcon copied={copied} />
                    <span>{copied ? "Copied!" : "Copy Number"}</span>
                </button>
            </div>
        </div>
    );
};

const AtithiApp: React.FC = () => {
    const { navigateTo } = useNavigation();
    const [activeSignupId, setActiveSignupId] = useState<string>(
        SIGNUP_SCREENS[0].id
    );
    const [activeTourId, setActiveTourId] = useState<string>(
        APP_TOUR_SCREENS[0].id
    );
    const [copiedPhone, setCopiedPhone] = useState(false);
    const [noticeSource, setNoticeSource] = useState<
        "hero" | "bottom" | "sticky" | null
    >(null);
    const [showStickyMobileBar, setShowStickyMobileBar] = useState(false);

    const copyTimerRef = useRef<number | null>(null);
    const noticeTimerRef = useRef<number | null>(null);

    const activeTourScreen =
        APP_TOUR_SCREENS.find((screen) => screen.id === activeTourId) ??
        APP_TOUR_SCREENS[0];

    const hasDownloadUrl = ATITHI_DOWNLOAD_URL.trim().length > 0;

    useEffect(() => {
        const handleScroll = () => {
            setShowStickyMobileBar(window.scrollY > 420);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        return () => {
            if (copyTimerRef.current !== null) {
                window.clearTimeout(copyTimerRef.current);
            }
            if (noticeTimerRef.current !== null) {
                window.clearTimeout(noticeTimerRef.current);
            }
        };
    }, []);

    const handleCopyPhone = async () => {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(ATITHI_CONTACT_PHONE_DISPLAY);
            } else {
                const textarea = document.createElement("textarea");
                textarea.value = ATITHI_CONTACT_PHONE_DISPLAY;
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                textarea.focus();
                textarea.select();
                document.execCommand("copy");
                document.body.removeChild(textarea);
            }
            setCopiedPhone(true);
            if (copyTimerRef.current !== null) {
                window.clearTimeout(copyTimerRef.current);
            }
            copyTimerRef.current = window.setTimeout(() => {
                setCopiedPhone(false);
            }, 2200);
        } catch {
            // Clipboard permission denied — tel link remains directly clickable
        }
    };

    const handlePlaceholderDownload = (source: "hero" | "bottom" | "sticky") => {
        setNoticeSource(source);
        if (noticeTimerRef.current !== null) {
            window.clearTimeout(noticeTimerRef.current);
        }
        noticeTimerRef.current = window.setTimeout(() => {
            setNoticeSource(null);
        }, 7000);
    };

    return (
        <div className="relative min-h-screen w-full overflow-x-clip text-white">
            {/* Shared dark portfolio gradient backdrop */}
            <div className="fixed inset-0 gradient-bg z-0" />

            {/* Subtle top ambient indigo spotlight */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[90vw] max-w-4xl h-[360px] bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.22),transparent_70%)] z-0"
            />

            <div className="relative z-10 pb-24 md:pb-12">
                {/* A. Minimal Sticky Header Bar */}
                <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0f1624]/85 backdrop-blur-md">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-[#4F46E5] flex items-center justify-center shadow-lg shadow-indigo-500/35 shrink-0">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    className="w-5 h-5 text-white"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                    />
                                </svg>
                            </div>
                            <div className="min-w-0">
                                <p className="text-base font-bold text-white leading-tight truncate">
                                    Atithi
                                </p>
                                <p className="text-[11px] sm:text-xs text-slate-400 leading-tight truncate">
                                    Hostel & PG Management
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                            <a
                                href={ATITHI_CONTACT_PHONE_TEL}
                                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-teal-300 bg-teal-400/10 border border-teal-400/25 hover:bg-teal-400/20 transition-colors"
                            >
                                <PhoneIcon className="w-3.5 h-3.5" />
                                <span>Call {ATITHI_CONTACT_PHONE_DISPLAY}</span>
                            </a>
                            <button
                                type="button"
                                onClick={() => navigateTo("home")}
                                className="group inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-slate-200 hover:text-teal-300 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-colors cursor-pointer"
                            >
                                <span>Portfolio</span>
                                <span
                                    aria-hidden="true"
                                    className="transition-transform group-hover:translate-x-0.5"
                                >
                                    →
                                </span>
                            </button>
                        </div>
                    </div>
                </header>

                {/* B. Hero Section (Above the Fold — Mobile Ads First) */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-12 sm:pt-12 sm:pb-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                        {/* Left Column — Value Prop + Primary Download + Direct Phone */}
                        <div className="lg:col-span-7 space-y-6">
                            {/* Release Pill */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs sm:text-sm text-slate-200">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="motion-reduce-static animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400" />
                                </span>
                                <span>Official Android App • Latest Release</span>
                            </div>

                            {/* Headline */}
                            <div className="space-y-3">
                                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
                                    Run Your Hostel & PG{" "}
                                    <span className="gradient-text block sm:inline">
                                        From Your Pocket
                                    </span>
                                </h1>
                                <p className="text-sm sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                                    Manage monthly residents, daily stays, room &
                                    bed availability, rent dues, and QR
                                    self-registration — all from one fast Android
                                    app built for Indian hostel & PG owners.
                                </p>
                            </div>

                            {/* Primary Action Block (Strict Order: Download -> Direct Phone) */}
                            <div className="space-y-4 max-w-xl">
                                <div>
                                    <DownloadCtaButton
                                        onPlaceholderClick={() =>
                                            handlePlaceholderDownload("hero")
                                        }
                                    />
                                    <p className="mt-2 text-xs text-slate-400 flex items-center gap-1.5">
                                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-400" />
                                        {hasDownloadUrl
                                            ? "Android 8.0+ • Safe APK Install"
                                            : "Direct Android APK • Instant setup after install"}
                                    </p>
                                </div>

                                {noticeSource === "hero" && !hasDownloadUrl && (
                                    <div
                                        role="status"
                                        aria-live="polite"
                                        className="rounded-xl border border-indigo-400/35 bg-indigo-500/15 px-4 py-3 text-xs sm:text-sm text-indigo-100 flex items-start justify-between gap-3"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                APK download link coming soon —
                                                call{" "}
                                                <a
                                                    href={
                                                        ATITHI_CONTACT_PHONE_TEL
                                                    }
                                                    className="underline font-bold text-teal-300"
                                                >
                                                    {
                                                        ATITHI_CONTACT_PHONE_DISPLAY
                                                    }
                                                </a>{" "}
                                                for instant WhatsApp/APK access.
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setNoticeSource(null)}
                                            aria-label="Dismiss download notice"
                                            className="text-slate-300 hover:text-white text-sm leading-none cursor-pointer px-1"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                )}

                                {/* Direct Call Line Immediately Below Download Button */}
                                <DirectCallCard
                                    copied={copiedPhone}
                                    onCopyPhone={handleCopyPhone}
                                />
                            </div>
                        </div>

                        {/* Right Column — Interactive Signup Phone Showcase */}
                        <div className="lg:col-span-5 flex justify-center">
                            <PhoneMockupShowcase
                                screens={SIGNUP_SCREENS}
                                activeScreenId={activeSignupId}
                                onSelectScreen={setActiveSignupId}
                                floating={true}
                                variant="signup"
                            />
                        </div>
                    </div>

                    {/* Core Highlights / Stats Strip */}
                    <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                        {ATITHI_STATS.map((stat) => (
                            <div
                                key={stat.value}
                                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5"
                            >
                                <p className="text-sm sm:text-base font-bold text-teal-300">
                                    {stat.value}
                                </p>
                                <p className="text-xs text-slate-300 mt-0.5 leading-snug">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* C. "Start in 3 Easy Steps" Strip */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                    <RevealItem>
                        <div className="mb-8">
                            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                                Quick Start
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                                Start in 3 Easy Steps
                            </h2>
                        </div>
                    </RevealItem>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                        {ATITHI_ONBOARDING_STEPS.map((item, index) => (
                            <RevealItem key={item.step} delayMs={index * 90}>
                                <div className="service-card rounded-2xl p-5 sm:p-6 h-full transition-all duration-300 hover:border-indigo-400/40">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#4F46E5]/20 border border-indigo-400/30 text-indigo-300 font-bold text-sm">
                                            {item.step}
                                        </span>
                                        <span className="title-and-tag-text tag-style text-[11px] font-semibold px-2.5 py-1 rounded-full">
                                            {item.subtitle}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-1.5">
                                        {item.step === "03" ? (
                                            <>
                                                Call{" "}
                                                <a
                                                    href={
                                                        ATITHI_CONTACT_PHONE_TEL
                                                    }
                                                    className="text-teal-300 hover:underline"
                                                >
                                                    {
                                                        ATITHI_CONTACT_PHONE_DISPLAY
                                                    }
                                                </a>{" "}
                                                or Submit Plan
                                            </>
                                        ) : (
                                            item.title
                                        )}
                                    </h3>
                                    <p className="text-sm text-slate-300 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </RevealItem>
                        ))}
                    </div>
                </section>

                {/* D. Features Grid (6 Core Modules) */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                    <RevealItem>
                        <div className="max-w-2xl mb-8 sm:mb-10">
                            <span className="text-xs font-semibold uppercase tracking-widest text-teal-300">
                                Everything Built In
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
                                Built for Real Hostel & PG Operations
                            </h2>
                            <p className="text-sm sm:text-base text-slate-300 mt-2">
                                From Aadhaar resident check-in and daily guest
                                stays to floor-wise bed availability and UPI
                                receipts — every daily desk workflow in one app.
                            </p>
                        </div>
                    </RevealItem>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                        {ATITHI_FEATURES.map((feature, index) => (
                            <RevealItem
                                key={feature.id}
                                delayMs={index * 70}
                                className="h-full"
                            >
                                <div className="service-card group relative rounded-2xl p-6 h-full transition-all duration-300 hover:scale-[1.01] hover:border-indigo-400/40 overflow-hidden">
                                    {/* Subtle top-border glow on hover */}
                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    />

                                    <div className="w-10 h-10 rounded-xl bg-[#4F46E5]/20 border border-indigo-400/30 text-indigo-300 flex items-center justify-center mb-4">
                                        <FeatureIcon icon={feature.icon} />
                                    </div>

                                    <h3 className="text-lg sm:text-xl font-bold title-and-tag-text mb-2.5">
                                        {feature.title}
                                    </h3>
                                    <p className="service-description text-sm leading-relaxed mb-4">
                                        {feature.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {feature.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="title-and-tag-text tag-style font-semibold text-xs px-3 py-1 rounded-full"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </RevealItem>
                        ))}
                    </div>
                </section>

                {/* E. Interactive App Screen Tour */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
                    <RevealItem>
                        <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-8 lg:p-10">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                                {/* Screen Selector & Highlights */}
                                <div className="lg:col-span-6 space-y-6">
                                    <div>
                                        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                                            Inside the App
                                        </span>
                                        <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                                            Explore Every Screen
                                        </h2>
                                        <p className="text-sm sm:text-base text-slate-300 mt-2">
                                            Tap a module below to preview real
                                            screens from the Atithi Android app.
                                        </p>
                                    </div>

                                    {/* Interactive Pill Switcher */}
                                    <div
                                        role="tablist"
                                        aria-label="Atithi app modules"
                                        className="flex flex-wrap gap-2"
                                    >
                                        {APP_TOUR_SCREENS.map((screen) => {
                                            const isActive =
                                                screen.id ===
                                                activeTourScreen.id;
                                            return (
                                                <button
                                                    key={screen.id}
                                                    type="button"
                                                    role="tab"
                                                    aria-selected={isActive}
                                                    onClick={() =>
                                                        setActiveTourId(
                                                            screen.id
                                                        )
                                                    }
                                                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                                                        isActive
                                                            ? "bg-[#4F46E5] text-white shadow-lg shadow-indigo-500/35"
                                                            : "bg-white/[0.05] text-slate-300 hover:text-white hover:bg-white/[0.1] border border-white/10"
                                                    }`}
                                                >
                                                    {screen.tabLabel}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Active Screen Details */}
                                    <div className="rounded-2xl border border-white/10 bg-[#0f1624]/60 p-5 space-y-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <h3 className="text-lg sm:text-xl font-bold text-white">
                                                {activeTourScreen.title}
                                            </h3>
                                            <span className="title-and-tag-text tag-style text-xs font-semibold px-2.5 py-1 rounded-full shrink-0">
                                                {activeTourScreen.badge}
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-300 leading-relaxed">
                                            {activeTourScreen.caption}
                                        </p>
                                        {activeTourScreen.highlights && (
                                            <ul className="space-y-2 pt-1">
                                                {activeTourScreen.highlights.map(
                                                    (highlight) => (
                                                        <li
                                                            key={highlight}
                                                            className="flex items-start gap-2.5 text-sm text-slate-200"
                                                        >
                                                            <span className="mt-1 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" />
                                                            <span>
                                                                {highlight}
                                                            </span>
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        )}
                                    </div>
                                </div>

                                {/* Phone Frame Preview */}
                                <div className="lg:col-span-6 flex justify-center">
                                    <PhoneMockupShowcase
                                        screens={APP_TOUR_SCREENS}
                                        activeScreenId={activeTourScreen.id}
                                        onSelectScreen={setActiveTourId}
                                        floating={false}
                                        variant="tour"
                                        showTabs={false}
                                    />
                                </div>
                            </div>
                        </div>
                    </RevealItem>
                </section>

                {/* F. Transparent Plans Card Strip */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                    <RevealItem>
                        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
                            <span className="text-xs font-semibold uppercase tracking-widest text-teal-300">
                                Simple Pricing
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
                                Transparent Plans for Every Property Size
                            </h2>
                            <p className="text-sm sm:text-base text-slate-300 mt-2">
                                Download the app first, set up your hostel, and
                                call{" "}
                                <a
                                    href={ATITHI_CONTACT_PHONE_TEL}
                                    className="text-teal-300 font-semibold hover:underline"
                                >
                                    {ATITHI_CONTACT_PHONE_DISPLAY}
                                </a>{" "}
                                for quick activation.
                            </p>
                        </div>
                    </RevealItem>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
                        {ATITHI_PLANS.map((plan, index) => (
                            <RevealItem
                                key={plan.id}
                                delayMs={index * 90}
                                className="h-full"
                            >
                                <div
                                    className={`relative rounded-2xl p-6 h-full flex flex-col justify-between transition-all duration-300 ${
                                        plan.highlighted
                                            ? "bg-gradient-to-b from-[#4F46E5]/20 via-[#0f1624]/90 to-emerald-500/10 border border-indigo-400/50 shadow-[0_0_40px_-12px_rgba(79,70,229,0.55)]"
                                            : "service-card hover:border-indigo-400/35"
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <h3 className="text-lg font-bold text-white">
                                                {plan.name}
                                            </h3>
                                            {plan.badge && (
                                                <span
                                                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                                                        plan.highlighted
                                                            ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/35"
                                                            : "bg-indigo-400/20 text-indigo-300 border border-indigo-400/30"
                                                    }`}
                                                >
                                                    {plan.badge}
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex items-baseline gap-1.5 mb-1">
                                            <span className="text-3xl font-bold text-white">
                                                {plan.price}
                                            </span>
                                            <span className="text-sm text-slate-400">
                                                {plan.period}
                                            </span>
                                        </div>
                                        <p className="text-xs sm:text-sm font-medium text-teal-300 mb-5">
                                            {plan.capacity}
                                        </p>

                                        <ul className="space-y-2.5 mb-6">
                                            {plan.features.map((feat) => (
                                                <li
                                                    key={feat}
                                                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                                                >
                                                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" />
                                                    <span>{feat}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <a
                                        href={ATITHI_CONTACT_PHONE_TEL}
                                        className={`inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full text-sm font-semibold transition-colors ${
                                            plan.highlighted
                                                ? "bg-[#4F46E5] hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                                                : "bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/10"
                                        }`}
                                    >
                                        <PhoneIcon className="w-4 h-4" />
                                        <span>
                                            Call {ATITHI_CONTACT_PHONE_DISPLAY}
                                        </span>
                                    </a>
                                </div>
                            </RevealItem>
                        ))}
                    </div>
                </section>

                {/* G. Bottom Conversion CTA Banner */}
                <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
                    <RevealItem>
                        <div className="relative rounded-3xl border border-indigo-400/30 bg-gradient-to-br from-[#4F46E5]/20 via-[#162037]/90 to-teal-500/10 p-6 sm:p-10 text-center overflow-hidden">
                            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                                <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
                                    Ready to Digitize Your Hostel or PG?
                                </h2>
                                <p className="text-sm sm:text-base text-slate-200">
                                    Download the Atithi Android APK now or call
                                    directly for a quick personal walkthrough.
                                </p>

                                <div className="flex justify-center">
                                    <DownloadCtaButton
                                        onPlaceholderClick={() =>
                                            handlePlaceholderDownload("bottom")
                                        }
                                    />
                                </div>

                                {noticeSource === "bottom" &&
                                    !hasDownloadUrl && (
                                        <div
                                            role="status"
                                            aria-live="polite"
                                            className="rounded-xl border border-indigo-400/35 bg-indigo-500/20 px-4 py-3 text-xs sm:text-sm text-indigo-100 flex items-center justify-between gap-3 text-left"
                                        >
                                            <p className="font-medium">
                                                APK download link coming soon —
                                                call{" "}
                                                <a
                                                    href={
                                                        ATITHI_CONTACT_PHONE_TEL
                                                    }
                                                    className="underline font-bold text-teal-300"
                                                >
                                                    {
                                                        ATITHI_CONTACT_PHONE_DISPLAY
                                                    }
                                                </a>{" "}
                                                for instant WhatsApp/APK access.
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setNoticeSource(null)
                                                }
                                                aria-label="Dismiss download notice"
                                                className="text-slate-300 hover:text-white text-sm leading-none cursor-pointer px-1"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    )}

                                <DirectCallCard
                                    copied={copiedPhone}
                                    onCopyPhone={handleCopyPhone}
                                    centered={true}
                                />
                            </div>
                        </div>
                    </RevealItem>
                </section>

                {/* Footer */}
                <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
                    <p>
                        Atithi — Hostel & PG Management App • Built by Nagaraju
                        Kasarla
                    </p>
                    <button
                        type="button"
                        onClick={() => navigateTo("home")}
                        className="text-slate-300 hover:text-teal-300 transition-colors cursor-pointer"
                    >
                        Visit Full Developer Portfolio →
                    </button>
                </footer>
            </div>

            {/* Placeholder Toast when Download URL is tapped from mobile sticky bar */}
            {noticeSource === "sticky" && !hasDownloadUrl && (
                <div
                    role="status"
                    aria-live="polite"
                    className="fixed bottom-20 md:bottom-6 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-2xl border border-indigo-400/40 bg-[#0f1624]/95 backdrop-blur-md p-4 shadow-2xl shadow-black/50 flex items-start justify-between gap-3"
                >
                    <div className="text-xs sm:text-sm text-slate-100">
                        <p className="font-semibold text-white mb-0.5">
                            APK download link coming soon
                        </p>
                        <p className="text-slate-300">
                            Call{" "}
                            <a
                                href={ATITHI_CONTACT_PHONE_TEL}
                                className="text-teal-300 font-semibold underline"
                            >
                                {ATITHI_CONTACT_PHONE_DISPLAY}
                            </a>{" "}
                            for instant WhatsApp/APK access.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setNoticeSource(null)}
                        aria-label="Close notification"
                        className="text-slate-400 hover:text-white text-sm leading-none cursor-pointer px-1"
                    >
                        ✕
                    </button>
                </div>
            )}

            {/* H. Mobile Sticky Bottom Conversion Bar (< 768px after hero scroll) */}
            <div
                aria-hidden={!showStickyMobileBar}
                className={`fixed bottom-0 inset-x-0 z-40 md:hidden backdrop-blur-md bg-[#0f1624]/92 border-t border-white/10 px-3 py-2.5 transition-all duration-300 ${
                    showStickyMobileBar
                        ? "translate-y-0 opacity-100"
                        : "translate-y-full opacity-0 pointer-events-none"
                }`}
            >
                <div className="max-w-md mx-auto grid grid-cols-2 gap-2.5">
                    <a
                        href={ATITHI_CONTACT_PHONE_TEL}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-full bg-teal-400/15 border border-teal-300/35 text-teal-300 text-xs sm:text-sm font-semibold active:scale-[0.98] transition-transform"
                    >
                        <PhoneIcon className="w-4 h-4 shrink-0" />
                        <span>Call {ATITHI_CONTACT_PHONE_DISPLAY}</span>
                    </a>
                    <DownloadCtaButton
                        onPlaceholderClick={() =>
                            handlePlaceholderDownload("sticky")
                        }
                        compact={true}
                        fullWidthOnMobile={false}
                    />
                </div>
            </div>
        </div>
    );
};

export default AtithiApp;
