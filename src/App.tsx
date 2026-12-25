import MouseGlow from "./components/features/MouseGlow";
import Root from "./pages/Root";
import AllProjects from "./pages/AllProjects";
import AtithiApp from "./pages/AtithiApp";
import { NavigationProvider, useNavigation } from "./context/NavigationContext";
import { useEffect } from 'react';

const DEFAULT_TITLE = "Nagaraju Kasarla - Full Stack Developer";
const ATITHI_APP_TITLE = "Atithi — Hostel & PG Management App | Download APK";

const AppContent = () => {
    const { currentRoute } = useNavigation();

    useEffect(() => {
        if (currentRoute === 'atithi-app') {
            document.title = ATITHI_APP_TITLE;
        } else {
            document.title = DEFAULT_TITLE;
        }
    }, [currentRoute]);

    return (
        <main className="min-h-screen bg-[#0f1624]">
            <MouseGlow />
            {currentRoute === 'home' && <Root />}
            {currentRoute === 'all-projects' && <AllProjects />}
            {currentRoute === 'atithi-app' && <AtithiApp />}
        </main>
    );
};

function App() {
    useEffect(() => {
        // Ensure content is visible and loader is removed
        document.body.classList.add('content-loaded');
        const loader = document.querySelector<HTMLElement>('.loading-spinner');
        if (loader) {
            loader.style.display = 'none';
        }
    }, []);

    return (
        <NavigationProvider>
            <AppContent />
        </NavigationProvider>
    );
}

export default App;
