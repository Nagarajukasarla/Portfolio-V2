import { useEffect, useRef, useState } from "react";

interface UseScrollRevealOptions {
    threshold?: number;
    rootMargin?: string;
}

/**
 * Observes when an element enters the viewport and reveals it once.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
    options: UseScrollRevealOptions = {}
) {
    const { threshold = 0.12, rootMargin = "0px 0px -24px 0px" } = options;
    const ref = useRef<T | null>(null);
    const [isVisible, setIsVisible] = useState<boolean>(() => {
        if (typeof window === "undefined") {
            return true;
        }
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    });

    useEffect(() => {
        if (isVisible) {
            return;
        }

        const element = ref.current;
        if (!element || typeof IntersectionObserver === "undefined") {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target);
                    }
                }
            },
            { threshold, rootMargin }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [isVisible, rootMargin, threshold]);

    return { ref, isVisible };
}
