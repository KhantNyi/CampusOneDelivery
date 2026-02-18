"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createOrderFromCart, getCart } from "@/lib/legacy";

export default function PaymentPage() {
  const router = useRouter();
  const [method, setMethod] = useState("cash");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const total = useMemo(() => {
    const sum = cart.reduce((acc, item) => acc + item.price * (item.qty || 1), 0);
    return sum > 0 ? sum + 5 : 0;
  }, [cart]);

  const confirm = () => {
    if (method === "credit_card") {
      router.push("/customer/payment-details");
      return;
    }
    const order = createOrderFromCart();
    if (order) router.push("/customer/tracking");
  };

  return (
    <div className="container">
      <div className="top-nav">
        <div className="page-title" style={{ margin: 0 }}>Select payment method</div>
      </div>

      <div className="payment-list">
        <label className="payment-option">
          <div className="payment-left">
            <img src="https://cdn-icons-png.flaticon.com/512/6124/6124998.png" alt="Google Pay" />
            <span>Google Pay</span>
          </div>
          <input type="radio" name="payment" value="google_pay" checked={method === "google_pay"} onChange={() => setMethod("google_pay")} />
        </label>

        <label className="payment-option">
          <div className="payment-left">
            <img src="https://cdn-icons-png.flaticon.com/512/5968/5968259.png" alt="Apple Pay" />
            <span>Apple Pay</span>
          </div>
          <input type="radio" name="payment" value="apple_pay" checked={method === "apple_pay"} onChange={() => setMethod("apple_pay")} />
        </label>

        <label className="payment-option">
          <div className="payment-left">
            <img src="https://cdn-icons-png.flaticon.com/512/179/179457.png" alt="Credit Card" />
            <span>Credit Card</span>
          </div>
          <input type="radio" name="payment" value="credit_card" checked={method === "credit_card"} onChange={() => setMethod("credit_card")} />
        </label>

        <label className="payment-option">
          <div className="payment-left">
            <img src="https://cdn-icons-png.flaticon.com/512/174/174861.png" alt="PayPal" />
            <span>Paypal</span>
          </div>
          <input type="radio" name="payment" value="paypal" checked={method === "paypal"} onChange={() => setMethod("paypal")} />
        </label>

        <label className="payment-option">
          <div className="payment-left">
            <img src="https://cdn-icons-png.flaticon.com/512/483/483547.png" alt="Wallet" />
            <span>Wallet Balance</span>
          </div>
          <input type="radio" name="payment" value="wallet" checked={method === "wallet"} onChange={() => setMethod("wallet")} />
        </label>

        <label className="payment-option">
          <div className="payment-left">
            <img src="https://cdn-icons-png.flaticon.com/512/2331/2331941.png" alt="Cash" />
            <span>Cash</span>
          </div>
          <input type="radio" name="payment" value="cash" checked={method === "cash"} onChange={() => setMethod("cash")} />
        </label>
      </div>

      <div className="cart-bill" style={{ border: "none", paddingTop: 50 }}>
        <div className="bill-row total">
          <span>Total</span>
          <span>{total} THB</span>
        </div>

        <button className="checkout-btn" onClick={confirm}>Confirm and Pay</button>
      </div>
    </div>
  );
}