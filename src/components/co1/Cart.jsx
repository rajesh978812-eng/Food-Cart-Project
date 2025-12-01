import React from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const total = cart.reduce((sum, i) => sum + i.price, 0);

  const placeOrder = () => {
    localStorage.removeItem("cart");
    navigate("/success");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <h3>No Items in Cart</h3>
      ) : (
        <div>
          {cart.map((item, index) => (
            <div key={index} style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px"
            }}>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
            </div>
          ))}

          <h2>Total: ₹{total}</h2>

          <button
            onClick={placeOrder}
            style={{
              padding: "10px 20px",
              background: "green",
              color: "#fff",
              cursor: "pointer"
            }}
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
