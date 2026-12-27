
import { useState } from "react";
import {
    UserRound,
    GraduationCap,
    Palette,
    SlidersHorizontal,
    ChevronRight,
    Settings
} from "lucide-react";

import PageContainer from "../../components/layout/PageContainer";
import Card from "../../components/common/Card";
import AppearanceSettings from "./AppearanceSettings";

import "./GlobalSettings.css";

const settingsSections = [
    {
        id: "profile",
        title: "Profile",
        description: "Manage your personal and account information.",
        icon: UserRound
    },
    {
        id: "classes",
        title: "Classes & Students",
        description: "Manage your teaching workspace and class settings.",
        icon: GraduationCap
    },
    {
        id: "appearance",
        title: "Appearance",
        description: "Customize themes, colours and layout density.",
        icon: Palette
    },
    {
        id: "preferences",
        title: "Preferences",
        description: "Configure your application preferences.",
        icon: SlidersHorizontal
    }
];

function GlobalSettings() {
    const [activeSection, setActiveSection] = useState("profile");

    const currentSection = settingsSections.find(
        (section) => section.id === activeSection
    );

    return (
        <PageContainer
            title="Global Settings"
            subtitle="Manage your profile, teaching workspace and application preferences."
        >
            <div className="settings-layout">
                <Card className="settings-sidebar">
                    <div className="settings-sidebar-heading">
                        <Settings size={17} />
                        <span>SETTINGS MENU</span>
                    </div>

                    <div className="settings-menu-list">
                        {settingsSections.map((section) => {
                            const Icon = section.icon;
                            const isActive = activeSection === section.id;

                            return (
                                <button
                                    key={section.id}
                                    type="button"
                                    className={`settings-menu-item ${isActive ? "active" : ""}`}
                                    onClick={() => setActiveSection(section.id)}
                                >
                                    <span className="settings-menu-icon">
                                        <Icon size={19} />
                                    </span>

                                    <span className="settings-menu-text">
                                        <strong>{section.title}</strong>
                                        <small>{section.description}</small>
                                    </span>

                                    <ChevronRight size={17} />
                                </button>
                            );
                        })}
                    </div>
                </Card>

                <Card className="settings-content">
                    <div className="settings-content-heading">
                        <div>
                            <h3>{currentSection?.title}</h3>
                            <p>{currentSection?.description}</p>
                        </div>
                    </div>
                    {activeSection === "appearance" ? (
                        <AppearanceSettings />
                    ) : (
                        <div className="settings-placeholder">
                            <div className="settings-placeholder-icon">
                                <Settings size={26} />
                            </div>

                            <h4>Configure your settings</h4>
                            <p>
                                This section is ready for its settings controls.
                                We'll build each section individually.
                            </p>
                        </div>
                    )}
                </Card>
            </div>
        </PageContainer>
    );
}

export default GlobalSettings;
