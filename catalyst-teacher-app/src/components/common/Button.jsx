
import Loader from "./loader";
import "./Button.css";

function Button({
    children,
    variant = "primary",
    size = "medium",
    loading = false,
    disabled = false,
    fullWidth = false,
    type = "button",
    onClick,
    ...props
}) {
    return (
        <button
            type={type}
            className={`app-button ${variant} ${size} ${fullWidth ? "full-width" : ""}`}
            onClick={onClick}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <Loader size="small" />}
            <span>{children}</span>
        </button>
    );
}

export default Button;
