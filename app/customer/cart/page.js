"use client";

import { useEffect, useMemo, useState } from "react";
import { getCart, updateQty } from "@/lib/legacy";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * (item.qty || 1), 0),
    [cart]
  );

  const total = subtotal > 0 ? subtotal + 5 : 0;
  const count = cart.reduce((acc, item) => acc + (item.qty || 1), 0);

  const handleQty = (name, change) => {
    const next = updateQty(name, change);
    setCart([...next]);
  };

  return (
    <div className="container">
      <div className="top-nav">
        <div className="page-title" style={{ margin: 0 }}>Cart({count})</div>
      </div>

      <div id="cartItems" className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.name}>
            <div className="cart-item-left">
              <div className="cart-item-img"></div>
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p>{item.price} THB</p>
              </div>
            </div>
            <div className="cart-controls">
              <span style={{ cursor: "pointer", padding: 5 }} onClick={() => handleQty(item.name, 1)}>+</span>
              <span>{item.qty || 1}</span>
              <span style={{ cursor: "pointer", padding: 5 }} onClick={() => handleQty(item.name, -1)}>-</span>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-bill">
        <div className="bill-row">
          <span>Subtotal</span>
          <span>{subtotal} THB</span>
        </div>
        <div className="bill-row">
          <span>Delivery fees</span>
          <span>5 THB</span>
        </div>
        <div className="bill-row total">
          <span>Total</span>
          <span>{total} THB</span>
        </div>

        <button className="checkout-btn" onClick={() => router.push("/customer/delivery-address")}>Check Out</button>
      </div>
    </div>
  );
}