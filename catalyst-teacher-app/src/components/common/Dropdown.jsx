
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import "./Dropdown.css";

function Dropdown({
    options = [],
    value,
    onChange,
    multiple = false,
    placeholder = "Select an option",
    searchable = true,
    disabled = false,
    label,
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const dropdownRef = useRef(null);

    const selectedValues = multiple
        ? (Array.isArray(value) ? value : [])
        : value !== undefined && value !== null ? [value] : [];

    const filteredOptions = options.filter((option) =>
        option.label.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
                setSearch("");
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
                setSearch("");
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    const handleSelect = (option) => {
        if (option.disabled) return;

        if (multiple) {
            const updatedValues = selectedValues.includes(option.value)
                ? selectedValues.filter((item) => item !== option.value)
                : [...selectedValues, option.value];

            onChange?.(updatedValues);
        } else {
            onChange?.(option.value);
            setIsOpen(false);
            setSearch("");
        }
    };

    const handleSelectAll = () => {
        const availableValues = filteredOptions
            .filter((option) => !option.disabled)
            .map((option) => option.value);

        const allSelected = availableValues.every((item) =>
            selectedValues.includes(item)
        );

        const updatedValues = allSelected
            ? selectedValues.filter((item) => !availableValues.includes(item))
            : [...new Set([...selectedValues, ...availableValues])];

        onChange?.(updatedValues);
    };

    const selectedLabels = options
        .filter((option) => selectedValues.includes(option.value))
        .map((option) => option.label);

    return (
        <div className="dropdown-field" ref={dropdownRef}>
            {label && <label className="dropdown-label">{label}</label>}

            <button
                type="button"
                className={`dropdown-trigger ${isOpen ? "active" : ""}`}
                onClick={() => !disabled && setIsOpen(!isOpen)}
                disabled={disabled}
                aria-expanded={isOpen}
                aria-haspopup="listbox"
            >
                <span className={selectedValues.length ? "selected-text" : "placeholder-text"}>
                    {multiple
                        ? selectedValues.length
                            ? `${selectedValues.length} selected`
                            : placeholder
                        : selectedLabels[0] || placeholder}
                </span>

                <ChevronDown
                    size={18}
                    className={`dropdown-arrow ${isOpen ? "rotated" : ""}`}
                />
            </button>

            {isOpen && (
                <div className="dropdown-menu">
                    {searchable && (
                        <div className="dropdown-search">
                            <Search size={16} />
                            <input
                                type="text"
                                placeholder="Search..."
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                autoFocus
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    aria-label="Clear search"
                                >
                                    <X size={15} />
                                </button>
                            )}
                        </div>
                    )}

                    {multiple && (
                        <div className="dropdown-actions">
                            <button type="button" onClick={handleSelectAll}>
                                Select all
                            </button>
                            <button type="button" onClick={() => onChange?.([])}>
                                Clear all
                            </button>
                        </div>
                    )}

                    <div className="dropdown-options" role="listbox" aria-multiselectable={multiple}>
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => {
                                const isSelected = selectedValues.includes(option.value);

                                return (
                                    <button
                                        type="button"
                                        key={option.value}
                                        className={`dropdown-option ${isSelected ? "selected" : ""}`}
                                        onClick={() => handleSelect(option)}
                                        disabled={option.disabled}
                                        role="option"
                                        aria-selected={isSelected}
                                    >
                                        <span>{option.label}</span>
                                        {isSelected && <Check size={17} />}
                                    </button>
                                );
                            })
                        ) : (
                            <p className="dropdown-empty">No options found</p>
                        )}
                    </div>
                </div>
            )}

            {multiple && selectedLabels.length > 0 && (
                <div className="dropdown-tags">
                    {selectedLabels.map((item) => (
                        <span className="dropdown-tag" key={item}>
                            {item}
                            <button
                                type="button"
                                aria-label={`Remove ${item}`}
                                onClick={() => {
                                    const option = options.find((opt) => opt.label === item);
                                    if (option) handleSelect(option);
                                }}
                            >
                                <X size={13} />
                            </button>
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Dropdown;
