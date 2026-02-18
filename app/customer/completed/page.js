"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CompletedPage() {
  const router = useRouter();

  useEffect(() => {
    const previous = document.body.style.cssText;
    document.body.style.background = "#ffffff";
    document.body.style.display = "flex";
    document.body.style.alignItems = "center";
    document.body.style.justifyContent = "center";
    document.body.style.minHeight = "100vh";

    return () => {
      document.body.style.cssText = previous;
    };
  }, []);

  return (
    <div className="container" style={{
      padding: 40,
      width: "100%",
      maxWidth: 400,
      minHeight: "auto",
      background: "white",
      borderRadius: 10,
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      position: "relative",
    }}>
      <div className="top-nav">
        <button className="back-btn" onClick={() => router.push("/customer/payment")}> 
          <i className="fa-solid fa-arrow-left"></i>
        </button>
      </div>

      <div className="login-content center" style={{
        marginTop: 40,
        textAlign: "center",
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
      }}>
        <h2 className="page-title" style={{ marginBottom: 40, textAlign: "center" }}>Payment Done!</h2>

        <div className="success-icon">
          <i className="fa-solid fa-check"></i>
        </div>

        <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 40, textAlign: "center" }}>Order Confirmed!</h3>

        <div className="cart-bill" style={{ border: "none", padding: 0, width: "100%" }}>
          <button className="checkout-btn" onClick={() => router.push("/customer/tracking")}>Track Order</button>
          <button className="secondary-btn" style={{ marginTop: 10, border: "none" }} onClick={() => router.push("/customer/location")}>Back to Home</button>
        </div>
      </div>

      <style jsx global>{`
        .success-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 2px solid #4CAF50;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #4CAF50;
          font-size: 40px;
          margin-bottom: 20px;
        }
      `}</style>
    </div>
  );
}