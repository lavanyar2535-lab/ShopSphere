import { useEffect, useState } from "react";
import API from "../../services/api";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/my");
      setOrders(res.data.orders);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    return status
      ?.toLowerCase()
      .replace(/\s+/g, "-");
  };

  if (loading) {
    return (
      <div className="orders-container">
        <h2>Loading Orders...</h2>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders-container empty-orders">
        <h2>No Orders Found</h2>
        <p>You haven't placed any orders yet.</p>
      </div>
    );
  }

  return (
    <div className="orders-container">

      <h1>My Orders</h1>

      {orders.map((order) => (

        <div
          className="order-card"
          key={order._id}
        >

          {/* Order Header */}

          <div className="order-header">

            <div>
              <h3>Order ID</h3>

              <p>
                #{order._id.slice(-8).toUpperCase()}
              </p>
            </div>

            <div>

              <span
                className={`status-badge ${getStatusClass(
                  order.orderStatus
                )}`}
              >
                {order.orderStatus}
              </span>

            </div>

          </div>

          <hr />

          {/* Order Items */}

          <h3>Products</h3>

          {order.items.map((item) => (

            <div
              className="order-item"
              key={item._id}
            >

             <img
  src={
    item.product.image
      ? item.product.image.startsWith("http")
        ? item.product.image
        : `http://localhost:5000${item.product.image}`
      : "https://placehold.co/100x100?text=No+Image"
  }
  alt={item.product.title}
  loading="lazy"
/>

              <div>

                <h4>
                  {item.product?.title}
                </h4>

                <p>
                  Price: ₹{item.product?.price}
                </p>

                <p>
                  Quantity: {item.quantity}
                </p>

              </div>

            </div>

          ))}

          <hr />

          {/* Order Footer */}

          <div className="order-footer">

            <div>

              <h3>Total Amount</h3>

              <p className="total-price">
                ₹{order.totalAmount}
              </p>

            </div>

            <div>

              <h3>Order Date</h3>

              <p>
                {new Date(
                  order.createdAt
                ).toLocaleDateString()}
              </p>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

export default Orders;