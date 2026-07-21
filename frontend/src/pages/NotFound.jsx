import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f8fafc",
      }}
    >
      <div
        style={{
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "90px",
            marginBottom: "10px",
            color: "#2563eb",
          }}
        >
          404
        </h1>

        <h2>Page Not Found</h2>

        <p
          style={{
            color: "#666",
            marginTop: "15px",
            marginBottom: "30px",
          }}
        >
          The page you're looking for doesn't exist.
        </p>

        <Link to="/">
          <button
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              padding: "12px 28px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Go Home
          </button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;