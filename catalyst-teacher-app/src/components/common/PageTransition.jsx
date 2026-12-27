import "../../styles/PageTransition.css";

function PageTransition({ children, pageKey }) {
    return (
        <div key={pageKey} className="page-transition">
            {children}
        </div>
    );
}

export default PageTransition;
