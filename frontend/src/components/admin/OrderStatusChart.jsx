import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = {
  Pending: "#f59e0b",      // Amber
  Confirmed: "#3b82f6",    // Blue
  Packed: "#8b5cf6",       // Purple
  Shipped: "#06b6d4",      // Cyan
  Delivered: "#22c55e",    // Green
  Cancelled: "#ef4444",    // Red
};

function OrderStatusChart({ data }) {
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
      <h2>Order Status</h2>

      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="status"
            outerRadius={110}
            label
          >
            {data.map((entry, index) => (
  <Cell
    key={index}
    fill={COLORS[entry.status] || "#94a3b8"}
  />
))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default OrderStatusChart;