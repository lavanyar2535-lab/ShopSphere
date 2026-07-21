import "./Loader.css";

function Loader() {
  return (
    <div
      className="loader-container"
      role="status"
      aria-live="polite"
    >
      <div className="loader"></div>

      <h2>Loading...</h2>
    </div>
  );
}

export default Loader;