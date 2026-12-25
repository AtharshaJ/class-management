
import "./Card.css";

function Card({
    children,
    title,
    subtitle,
    action,
    className = "",
    padding,
    ...props
}) {
    return (
        <section
            className={`app-card ${className}`}
            style={padding ? { padding } : {}}
            {...props}
        >
            {(title || subtitle || action) && (
                <div className="app-card-header">
                    <div>
                        {title && <h3 className="app-card-title">{title}</h3>}
                        {subtitle && (
                            <p className="app-card-subtitle">{subtitle}</p>
                        )}
                    </div>

                    {action && (
                        <div className="app-card-action">
                            {action}
                        </div>
                    )}
                </div>
            )}

            <div className="app-card-content">
                {children}
            </div>
        </section>
    );
}

export default Card;
