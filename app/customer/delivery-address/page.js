"use client";

import { useRouter } from "next/navigation";

export default function DeliveryAddressPage() {
  const router = useRouter();

  return (
    <div className="container">
      <div className="top-nav">
        <div className="page-title">Delivery Address</div>
      </div>

      <div className="login-content" style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 20 }}>Enter your delivery address</p>

        <div className="input-group">
          <input type="text" placeholder="Full Name" style={{ textAlign: "center" }} />
        </div>

        <div className="input-group">
          <input type="text" placeholder="Street Address" style={{ textAlign: "center" }} />
        </div>

        <div className="input-group">
          <input type="text" placeholder="City" style={{ textAlign: "center" }} />
        </div>

        <div className="input-group">
          <input type="text" placeholder="Postal Code" style={{ textAlign: "center" }} />
        </div>

        <div className="input-group">
          <input type="tel" placeholder="Phone Number" style={{ textAlign: "center" }} />
        </div>

        <div className="input-group">
          <textarea
            placeholder="Special Instructions (Optional)"
            rows={3}
            style={{
              textAlign: "center",
              width: "100%",
              padding: 16,
              borderRadius: 8,
              border: "1px solid var(--input-border)",
              background: "var(--input-bg)",
              outline: "none",
            }}
          ></textarea>
        </div>

        <div className="cart-bill" style={{ marginTop: 40, border: "none", padding: 0 }}>
          <button className="checkout-btn" onClick={() => router.push("/customer/payment")}>Continue to Payment</button>
          <button className="secondary-btn" style={{ marginTop: 10, border: "none" }} onClick={() => router.push("/customer/cart")}>Back to Cart</button>
        </div>
      </div>
    </div>
  );
}