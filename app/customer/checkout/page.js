"use client";

import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();

  return (
    <div className="container">
      <div className="top-nav">
        <div className="page-title" style={{ margin: 0 }}>Delivery Information</div>
      </div>

      <div className="login-content" style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 20, textAlign: "center" }}>
          Enter delivery details for seamless service
        </p>

        <div className="input-group">
          <input type="text" placeholder="Your Name" style={{ textAlign: "center" }} />
        </div>

        <div className="input-group">
          <input type="text" placeholder="Delivery Address" style={{ textAlign: "center" }} />
        </div>

        <div className="input-group">
          <input type="tel" placeholder="Phone Number" style={{ textAlign: "center" }} />
        </div>

        <div className="input-group">
          <input type="text" placeholder="Special Instructions (Optional)" style={{ textAlign: "center" }} />
        </div>

        <div className="cart-bill" style={{ marginTop: 40, border: "none", padding: 0 }}>
          <button className="checkout-btn" onClick={() => router.push("/customer/payment")}>Confirm</button>
          <button className="secondary-btn" style={{ marginTop: 10, border: "none" }} onClick={() => router.push("/customer/cart")}>Cancel</button>
        </div>
      </div>
    </div>
  );
}