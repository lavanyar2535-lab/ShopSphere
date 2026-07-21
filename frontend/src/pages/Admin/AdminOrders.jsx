import { useEffect, useState } from "react";
import API from "../../services/api";
import { toast } from "react-toastify";
import EmptyState from "../../components/common/EmptyState";
import "./AdminOrders.css";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/admin/all");

      console.log("Orders API:", res.data.orders);

      setOrders(res.data.orders);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, orderStatus) => {
    try {
      await API.put(`/orders/admin/${id}/status`, {
        orderStatus,
      });

      toast.success("Order updated successfully!");

      fetchOrders();
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to update order"
      );
    }
  };

if (orders.length === 0) {
  return (
    <EmptyState
      title="No Orders"
      subtitle="Orders will appear here once customers place them."
    />
  );
}


  return (
    <div className="admin-orders"
      style={{
        width: "90%",
        margin: "40px auto",
      }}
    >
      <h1>📦 Order Management</h1>

      <table className="orders-table"
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr
            style={{
              background: "#1e293b",
              color: "white",
            }}
          >
            <th style={{ padding: "12px" }}>Order ID</th>
            <th>User</th>
            <th>Total</th>
            <th>Status</th>
            <th>Items</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td
                colSpan="6"
                style={{
                  textAlign: "center",
                  padding: "30px",
                }}
              >
                No Orders Found
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr
                key={order._id}
                style={{
                  borderBottom: "1px solid #ddd",
                }}
              >
                <td style={{ padding: "10px" }}>
                  {order._id.slice(-6).toUpperCase()}
                </td>

                <td>
                  {order.user?.name || "Unknown User"}
                </td>

                <td>
                  ₹{order.totalAmount}
                </td>

                <td>

<div
className={`status ${order.orderStatus.toLowerCase()}`}
style={{marginBottom:"10px"}}
>
{order.orderStatus}
</div>

<select
value={order.orderStatus}
onChange={(e)=>
updateStatus(order._id,e.target.value)
}
>
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Packed">Packed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>

                <td>{order.items.length}</td>

                <td>
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminOrders;