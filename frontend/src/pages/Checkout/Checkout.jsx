import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../services/api";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = async () => {
    try {
      const res = await API.post("/orders", formData);

      toast.success(res.data.message);

      navigate("/orders");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to place order"
      );
    }
  };

  return (
    <div className="checkout-page">

      <h1 className="checkout-title">
        Secure Checkout
      </h1>

      <div className="checkout-layout">

        {/* Shipping Form */}

        <div className="checkout-form">

          <h2>Shipping Address</h2>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Delivery Address"
            value={formData.address}
            onChange={handleChange}
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
          />

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
          />

        </div>

        {/* Order Summary */}

        <div className="checkout-summary">

          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Payment</span>
            <span>Cash on Delivery</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>FREE</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span>3–5 Days</span>
          </div>

          <hr />

          <button
            className="place-order-btn"
            onClick={placeOrder}
          >
            Place Order
          </button>

        </div>

      </div>

    </div>
  );
}

export default Checkout;