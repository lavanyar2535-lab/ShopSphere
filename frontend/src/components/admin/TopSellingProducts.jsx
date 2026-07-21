function TopSellingProducts({ products }) {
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
      <h2>🏆 Top Selling Products</h2>

      {products.length === 0 ? (
        <p>No sales available.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "15px",
          }}
        >
          <thead>
            <tr>
              <th align="left">Product</th>
              <th align="center">Units Sold</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product, index) => (
              <tr key={index}>
                <td style={{ padding: "12px 0" }}>
                  {product.title}
                </td>

                <td
                  align="center"
                  style={{
                    fontWeight: "bold",
                    color: "#2563eb",
                  }}
                >
                  {product.sold}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TopSellingProducts;