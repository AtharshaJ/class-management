
import {
    createContext,
    useCallback,
    useContext,
    useState,
} from "react";
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import "./Toast.css";

const ToastContext = createContext(null);

const icons = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info,
};

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const showToast = useCallback((message, type = "success") => {
        const id = crypto.randomUUID();

        setToasts((current) => [
            ...current,
            { id, message, type },
        ]);

        setTimeout(() => {
            setToasts((current) =>
                current.filter((toast) => toast.id !== id)
            );
        }, 3500);
    }, []);

    const removeToast = (id) => {
        setToasts((current) =>
            current.filter((toast) => toast.id !== id)
        );
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}

            <div className="toast-container" aria-live="polite">
                {toasts.map((toast) => {
                    const Icon = icons[toast.type] || Info;

                    return (
                        <div
                            key={toast.id}
                            className={`app-toast ${toast.type}`}
                            role="status"
                        >
                            <Icon size={19} />

                            <span>{toast.message}</span>

                            <button
                                type="button"
                                onClick={() => removeToast(toast.id)}
                                aria-label="Dismiss notification"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    );
                })}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);

    if (!context) {
        throw new Error("useToast must be used inside ToastProvider");
    }

    return context;
}
