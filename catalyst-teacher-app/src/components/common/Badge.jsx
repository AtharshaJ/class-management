
import "./Badge.css";

function Badge({
    children,
    variant = "default",
    size = "medium",
    dot = false,
}) {
    return (
        <span className={`app-badge ${variant} ${size}`}>
            {dot && <span className="badge-dot" />}
            {children}
        </span>
    );
}

export default Badge;
