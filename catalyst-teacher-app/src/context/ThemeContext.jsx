
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(
        () => localStorage.getItem("catalyst-theme") || "light"
    );

    const [density, setDensity] = useState(
        () => localStorage.getItem("catalyst-density") || "compact"
    );

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("catalyst-theme", theme);
    }, [theme]);

    useEffect(() => {
        document.documentElement.setAttribute("data-density", density);
        localStorage.setItem("catalyst-density", density);
    }, [density]);

    const toggleTheme = () => {
        setTheme((current) =>
            current === "light" ? "dark" : "light"
        );
    };

    const toggleDensity = () => {
        setDensity((current) =>
            current === "compact" ? "comfortable" : "compact"
        );
    };

    return (
        <ThemeContext.Provider
            value={{
                theme,
                density,
                setTheme,
                setDensity,
                toggleTheme,
                toggleDensity,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }

    return context;
}
