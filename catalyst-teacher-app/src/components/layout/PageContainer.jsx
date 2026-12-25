
import "./PageContainer.css";

function PageContainer({ children, title, subtitle, action, className = "" }) {
    return (
        <main className={`page-container ${className}`}>
            {(title || subtitle || action) && (
                <div className="page-header">
                    <div className="page-heading">
                        {title && <h2>{title}</h2>}
                        {subtitle && <p>{subtitle}</p>}
                    </div>

                    {action && (
                        <div className="page-header-action">
                            {action}
                        </div>
                    )}
                </div>
            )}

            <div className="page-content">
                {children}
            </div>
        </main>
    );
}

export default PageContainer;
