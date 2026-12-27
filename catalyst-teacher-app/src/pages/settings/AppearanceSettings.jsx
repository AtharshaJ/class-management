
import { Sun, Moon, Check, LayoutGrid, Rows3 } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import Card from "../../components/common/Card";
import "./AppearanceSettings.css";

function AppearanceSettings() {
    const { theme, setTheme, density, setDensity } = useTheme();

    return (
        <div className="appearance-settings">

            {/* Theme selection */}
            <section className="appearance-section">
                <div className="appearance-section-heading">
                    <div>
                        <h4>Colour Theme</h4>
                        <p>Choose the appearance of your workspace.</p>
                    </div>
                </div>

                <div className="appearance-options">
                    <button
                        type="button"
                        className={`appearance-option ${theme === "light" ? "selected" : ""}`}
                        onClick={() => setTheme("light")}
                    >
                        <div className="theme-preview light-preview">
                            <div className="preview-sidebar" />
                            <div className="preview-content">
                                <div />
                                <div />
                                <div />
                            </div>
                        </div>

                        <div className="appearance-option-details">
                            <span className="appearance-option-icon">
                                <Sun size={19} />
                            </span>
                            <div>
                                <strong>Light Mode</strong>
                                <small>Clean and refreshing</small>
                            </div>
                            {theme === "light" && (
                                <Check className="appearance-check" size={19} />
                            )}
                        </div>
                    </button>

                    <button
                        type="button"
                        className={`appearance-option ${theme === "dark" ? "selected" : ""}`}
                        onClick={() => setTheme("dark")}
                    >
                        <div className="theme-preview dark-preview">
                            <div className="preview-sidebar" />
                            <div className="preview-content">
                                <div />
                                <div />
                                <div />
                            </div>
                        </div>

                        <div className="appearance-option-details">
                            <span className="appearance-option-icon">
                                <Moon size={19} />
                            </span>
                            <div>
                                <strong>Dark Mode</strong>
                                <small>Comfortable in low light</small>
                            </div>
                            {theme === "dark" && (
                                <Check className="appearance-check" size={19} />
                            )}
                        </div>
                    </button>
                </div>
            </section>

            {/* Accent colour */}
            <section className="appearance-section">
                <div className="appearance-section-heading">
                    <div>
                        <h4>Accent Colour</h4>
                        <p>Your accent colour automatically adapts to the selected theme.</p>
                    </div>
                </div>

                <Card className="accent-preview-card">
                    <div className="accent-preview-info">
                        <span
                            className="accent-colour-circle"
                            style={{
                                background: theme === "light" ? "#16865B" : "#D6C09A"
                            }}
                        />
                        <div>
                            <strong>
                                {theme === "light" ? "Emerald" : "Champagne"}
                            </strong>
                            <small>
                                {theme === "light" ? "#16865B" : "#D6C09A"}
                            </small>
                        </div>
                    </div>

                    <span className="accent-auto-label">
                        <Check size={14} />
                        Automatic
                    </span>
                </Card>
            </section>

            {/* Layout density */}
            <section className="appearance-section">
                <div className="appearance-section-heading">
                    <div>
                        <h4>Layout Density</h4>
                        <p>Control the spacing throughout your workspace.</p>
                    </div>
                </div>

                <div className="density-options">
                    <button
                        type="button"
                        className={`density-option ${density === "compact" ? "selected" : ""}`}
                        onClick={() => setDensity("compact")}
                    >
                        <div className="density-preview compact-density">
                            <LayoutGrid size={29} />
                            <span />
                            <span />
                            <span />
                        </div>

                        <div className="density-option-details">
                            <div>
                                <strong>Compact</strong>
                                <small>More content, less spacing</small>
                            </div>
                            {density === "compact" && (
                                <Check size={18} className="appearance-check" />
                            )}
                        </div>
                    </button>

                    <button
                        type="button"
                        className={`density-option ${density === "comfortable" ? "selected" : ""}`}
                        onClick={() => setDensity("comfortable")}
                    >
                        <div className="density-preview comfortable-density">
                            <Rows3 size={29} />
                            <span />
                            <span />
                            <span />
                        </div>

                        <div className="density-option-details">
                            <div>
                                <strong>Comfortable</strong>
                                <small>More breathing space</small>
                            </div>
                            {density === "comfortable" && (
                                <Check size={18} className="appearance-check" />
                            )}
                        </div>
                    </button>
                </div>
            </section>

        </div>
    );
}

export default AppearanceSettings;
