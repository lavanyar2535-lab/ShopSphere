import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState(null);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCart(res.data.cart);
    } catch (error) {
      console.log(error);
    }
  };

  // Increase Quantity
  const increaseQuantity = async (productId, quantity) => {
    try {
      await API.put(`/cart/update/${productId}`, {
        quantity: quantity + 1,
      });

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  // Decrease Quantity
  const decreaseQuantity = async (productId, quantity) => {
    if (quantity === 1) return;

    try {
      await API.put(`/cart/update/${productId}`, {
        quantity: quantity - 1,
      });

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  // Remove Item
  const removeItem = async (productId) => {
    try {
      await API.delete(`/cart/remove/${productId}`);

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  if (!cart || cart.items.length === 0) {
    return (
      <div className="cart-container">
        <h1>🛒 Shopping Cart</h1>
        <h2>Your Cart is Empty</h2>
      </div>
    );
  }

  const grandTotal = cart.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h1>🛒 Shopping Cart</h1>

      <div className="cart-layout">

        {/* LEFT SIDE */}

        <div className="cart-left">

          {cart.items.map((item) => (
            <div
              className="cart-item"
              key={item.product._id}
            >
              <img
  src={
    item.product.image
      ? item.product.image.startsWith("http")
        ? item.product.image
        : `http://localhost:5000${item.product.image}`
      : "https://placehold.co/200x200?text=No+Image"
  }
  alt={item.product.title}
  loading="lazy"
/>

              <div className="cart-details">

                <h2>{item.product.title}</h2>

                <p>
                  Category : {item.product.category}
                </p>

                <p>
                  Price : ₹
                  {item.product.price.toLocaleString()}
                </p>

                <div className="quantity-controls">

                  <button
                    onClick={() =>
                      decreaseQuantity(
                        item.product._id,
                        item.quantity
                      )
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      increaseQuantity(
                        item.product._id,
                        item.quantity
                      )
                    }
                  >
                    +
                  </button>

                </div>

                <h3>
                  Subtotal : ₹
                  {(
                    item.product.price *
                    item.quantity
                  ).toLocaleString()}
                </h3>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeItem(item.product._id)
                  }
                >
                  Remove
                </button>

              </div>
            </div>
          ))}

        </div>

        {/* RIGHT SIDE */}

        <div className="cart-right">

          <div className="summary-card">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{cart.items.length}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>
                ₹{grandTotal.toLocaleString()}
              </span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total</span>

              <span>
                ₹{grandTotal.toLocaleString()}
              </span>
            </div>

            <Link to="/checkout">
              <button className="checkout-btn">
                Proceed to Checkout
              </button>
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Cart;