import React from "react";

import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";
import { useState } from "react";

const ORDERS = [
  {
    id:1,
    product: "Banana",
    price: 54.6,
    quantity: 3,
  },
  { 
      id:2,
    product: "Computer",
    price: 100.5,
    quantity: 4,
  },
  {
    id:3,
    product: "Table",
    price: 1070,
    quantity: 3,
  },
];


export default function App() {
  const [orders, setOrders] =useState(ORDERS);
  const updateQuantities = (id , newQuantity) => {
    setOrders((previous)=> {
     return previous.map((item)=>{
        return item.id === id ? {...item , quantity: newQuantity} : item
      });
    });

  };
 // Calculate the total price inside the render
  const total = orders.reduce((a, b) => a + b.price * b.quantity, 0);
  return (
    
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {
          orders.map((item)=>{
            return(
            <OrderCard key={item.id}
            item={item}
             updateQuantity={updateQuantities}></OrderCard>
            )
          })
        
        }

      </div>

      <CheckoutButton total={total}></CheckoutButton>
    </>
  );
}

