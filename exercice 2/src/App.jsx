import React, { useState } from "react";
import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

// Initial orders data
const ORDERS = [
  { id: 1, product: "Banana", price: 54.6, quantity: 3 },
  { id: 2, product: "Computer", price: 100.5, quantity: 4 },
  { id: 3, product: "Table", price: 1070, quantity: 3 },
];

export default function App() {
  const [orders, setOrders] = useState(ORDERS);

  // Calculate the total price inside the render to reflect the latest state
  const total = orders.reduce((a, b) => a + b.price * b.quantity, 0);

  // Log to see if App is rendering
  console.log("Rendering App component");

  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {orders.map((item) => (
          <OrderCard key={item.id} item={item} updateQuantity={() => {}} />
        ))}
      </div>

      <CheckoutButton total={total} />
    </>
  );
}