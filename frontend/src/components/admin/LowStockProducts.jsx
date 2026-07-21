function LowStockProducts({ products }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "25px",
        borderRadius: "12px",
        marginTop: "0",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <h2>⚠️ Low Stock Products</h2>

      {products.length === 0 ? (
        <p style={{ color: "green" }}>
          All products are sufficiently stocked.
        </p>
      ) : (
        <table
          style={{
            width: "100%",
            marginTop: "15px",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th align="left">Product</th>
              <th align="left">Stock Left</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product, index) => (
              <tr key={index}>
                <td style={{ padding: "10px 0" }}>
                  {product.title}
                </td>

                <td
                  style={{
                    color: "red",
                    fontWeight: "bold",
                  }}
                >
                  {product.stock}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default LowStockProducts;