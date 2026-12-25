
import { Sun, Moon, Settings } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import "./AppHeader.css";

function AppHeader({ onOpenSettings }) {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="app-header">
            <div className="header-brand">
                <div className="brand-logo">
                    <svg viewBox="0 0 200 200" width="38" height="38">
                        <polygon
                            points="68,44 132,44 165,100 132,156 68,156 35,100"
                            fill="none"
                            stroke="var(--logo-outline)"
                            strokeWidth="7"
                            strokeLinejoin="round"
                            strokeLinecap="round"
                        />
                        <circle cx="100" cy="100" r="32" fill="var(--logo-center)" />
                        <circle cx="132" cy="44" r="14" fill="var(--logo-dot)" />
                    </svg>
                </div>

                <div className="brand-details">
                    <h1>Catalyst Chemistry</h1>
                    <span>Teacher Workspace</span>
                </div>
            </div>

            <div className="header-actions">
                <button
                    type="button"
                    className="header-icon-button"
                    onClick={toggleTheme}
                    title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                    aria-label="Toggle theme"
                >
                    {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
                </button>

                <button
                    type="button"
                    className="header-icon-button"
                    onClick={onOpenSettings}
                    title="Global Settings"
                    aria-label="Open global settings"
                >
                    <Settings size={19} />
                </button>

                <div className="header-profile">
                    <div className="profile-avatar">T</div>
                    <div className="profile-details">
                        <strong>Teacher</strong>
                        <span>Administrator</span>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default AppHeader;
