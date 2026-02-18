"use client";

import { useRouter } from "next/navigation";
import { createOrderFromCart } from "@/lib/legacy";

export default function PaymentDetailsPage() {
  const router = useRouter();

  const completePayment = () => {
    const order = createOrderFromCart();
    if (order) router.push("/customer/tracking");
  };

  return (
    <div className="container">
      <div className="top-nav">
        <button className="back-btn" onClick={() => router.push("/customer/payment")}> 
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="page-title" style={{ margin: 0 }}>Payment Details</div>
      </div>

      <div className="login-content" style={{ maxWidth: 600, margin: "0 auto", textAlign: "left" }}>
        <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 20, textAlign: "center" }}>
          Enter your payment information
        </p>

        <div className="input-group">
          <input type="text" placeholder="Cardholder Name" />
        </div>

        <div className="input-group">
          <input type="text" placeholder="Card Number" maxLength={19} />
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <div className="input-group" style={{ flex: 1 }}>
            <input type="text" placeholder="MM/YY" maxLength={5} />
          </div>
          <div className="input-group" style={{ flex: 1 }}>
            <input type="text" placeholder="CVV" maxLength={4} />
          </div>
        </div>

        <div className="input-group">
          <input type="text" placeholder="Billing Address" />
        </div>

        <div className="cart-bill" style={{ marginTop: 40, border: "none", padding: 0 }}>
          <button className="checkout-btn" onClick={completePayment}>Complete Payment</button>
          <button className="secondary-btn" style={{ marginTop: 10, border: "none" }} onClick={() => router.push("/customer/payment")}>Back</button>
        </div>
      </div>
    </div>
  );
}