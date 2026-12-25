import "./Loader.css";

function Loader({ size = "medium", fullScreen = false }) {
    return (
        <div className={`loader-container ${fullScreen ? "fullscreen" : ""}`}>
            <div className={`loader-spinner ${size}`} />
        </div>
    );
}

export default Loader;