import React, { createContext, useContext, useState, useEffect } from 'react';

type Route = 'home' | 'all-projects' | 'atithi-app';

interface NavigationContextType {
    currentRoute: Route;
    navigateTo: (route: Route) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

const getRouteFromPathname = (pathname: string): Route => {
    const normalizedPath = pathname.replace(/\/+$/, '') || '/';
    if (normalizedPath === '/atithi-app') {
        return 'atithi-app';
    }
    if (normalizedPath === '/all-projects') {
        return 'all-projects';
    }
    return 'home';
};

const getPathFromRoute = (route: Route): string => {
    if (route === 'atithi-app') {
        return '/atithi-app';
    }
    if (route === 'all-projects') {
        return '/all-projects';
    }
    return '/';
};

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Initialize state based on current URL pathname (preserving UTM query strings)
    const getInitialRoute = (): Route => {
        return getRouteFromPathname(window.location.pathname);
    };

    const [currentRoute, setCurrentRoute] = useState<Route>(getInitialRoute());

    // Handle browser back/forward buttons
    useEffect(() => {
        const handlePopState = () => {
            setCurrentRoute(getRouteFromPathname(window.location.pathname));
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    const navigateTo = (route: Route) => {
        setCurrentRoute(route);
        // Update URL without page reload
        const path = getPathFromRoute(route);
        window.history.pushState({}, '', path);
        window.scrollTo({ top: 0, behavior: 'auto' });
    };

    return (
        <NavigationContext.Provider value={{ currentRoute, navigateTo }}>
            {children}
        </NavigationContext.Provider>
    );
};

export const useNavigation = () => {
    const context = useContext(NavigationContext);
    if (!context) {
        throw new Error('useNavigation must be used within a NavigationProvider');
    }
    return context;
};
