import React from "react";
import { useState } from "react";
import CheckoutButton from "./CheckoutButton";

export default function OrderCard({ item, updateQuantity}) {

  function handleDecrement(){
       if(item.quantity > 1){
     updateQuantity(item.id , item.quantity-1);
        } //decrease quantity
  }
  
  function handleIncrement(){
     updateQuantity(item.id , item.quantity+1); //increment quantity
   
  }
  return (
    <div className="order">
      <div>
        <h4>{item.product}</h4>
        <small>${item.price.toFixed(2)}</small>
      </div>

      <div className="order-quantity">
        <div className="order-button" onClick={handleDecrement}>-</div>
        <h4>{item.quantity}</h4>
        <div className="order-button" onClick={handleIncrement}>+</div>
      </div>
    </div>
  );
}
