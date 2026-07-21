function EmptyState({
  title = "No Data Found",
  subtitle = "Nothing to display.",
}) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "50px",
        textAlign: "center",
        marginTop: "30px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <div
        style={{
          fontSize: "60px",
          marginBottom: "20px",
        }}
      >
        📦
      </div>

      <h2>{title}</h2>

      <p
        style={{
          color: "#666",
        }}
      >
        {subtitle}
      </p>
    </div>
  );
}

export default EmptyState;