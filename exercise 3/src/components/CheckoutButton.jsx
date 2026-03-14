import React, { useState } from "react";

export default function CheckoutButton({ total }) {
  const [isCheckout, setIsCheckout] = useState(false);

  // If you need to toggle isCheckout, you should do it based on some event or condition
  const toggleCheckout = () => {
    setIsCheckout((prev) => !prev); // Toggle the state based on the previous value
  };

  return (
    <div className="checkout-button" onClick={toggleCheckout}>
      <p>Checkout</p>
      <p className="right">{"$ " + total}</p>
    </div>
  );
}