
import {
    LayoutDashboard,
    Users,
    BookOpen,
    Wallet
} from "lucide-react";
import "./FloatingNavigation.css";

const navigationItems = [
    { label: "Dashboard", icon: LayoutDashboard, value: "dashboard" },
    { label: "Students", icon: Users, value: "students" },
    { label: "Classes", icon: BookOpen, value: "classes" },
    { label: "Fees", icon: Wallet, value: "fees" }
];

function FloatingNavigation({ activePage = "dashboard", onNavigate }) {
    return (
        <nav className="floating-navigation" aria-label="Main navigation">
            {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.value;

                return (
                    <button
                        key={item.value}
                        type="button"
                        className={`floating-nav-item ${isActive ? "active" : ""}`}
                        onClick={() => onNavigate?.(item.value)}
                        aria-current={isActive ? "page" : undefined}
                    >
                        <Icon size={19} strokeWidth={2} />
                        <span>{item.label}</span>
                    </button>
                );
            })}
        </nav>
    );
}

export default FloatingNavigation;
