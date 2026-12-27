
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import "./Input.css";

function Input({
    label,
    type = "text",
    placeholder,
    value,
    onChange,
    error,
    helperText,
    required = false,
    disabled = false,
    readOnly = false,
    leftIcon,
    rightIcon,
    ...props
}) {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;

    return (
        <div className="input-field">
            {label && (
                <label className="input-label">
                    {label}
                    {required && <span className="input-required"> *</span>}
                </label>
            )}

            <div className={`input-wrapper ${error ? "has-error" : ""}`}>
                {leftIcon && (
                    <span className="input-icon left">{leftIcon}</span>
                )}

                <input
                    type={inputType}
                    className="app-input"
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    required={required}
                    disabled={disabled}
                    readOnly={readOnly}
                    {...props}
                />

                {isPassword ? (
                    <button
                        type="button"
                        className="input-icon right password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                ) : (
                    rightIcon && (
                        <span className="input-icon right">{rightIcon}</span>
                    )
                )}
            </div>

            {error && <p className="input-error">{error}</p>}
            {!error && helperText && (
                <p className="input-helper">{helperText}</p>
            )}
        </div>
    );
}

export default Input;
