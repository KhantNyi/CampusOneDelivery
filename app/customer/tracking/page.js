"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllOrders, getCurrentOrderId } from "@/lib/legacy";

export default function TrackingPage() {
  const router = useRouter();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const update = () => {
      const currentOrderId = getCurrentOrderId();
      const allOrders = getAllOrders();
      const found = allOrders.find((o) => o.id === currentOrderId);
      setOrder(found || null);
    };

    update();
    const id = window.setInterval(update, 2000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="container" style={{ maxWidth: 900 }}>
      {!order ? (
        <div style={{ textAlign: "center", padding: 50, color: "#9ca3af" }}>
          <h3>No active order found</h3>
          <p>Place an order to see its status here.</p>
        </div>
      ) : (
        <div className="tracking-card">
          <div className="tracking-header">
            <div>
              <h2>Order #{order.id}</h2>
              <p>{order.date}, {order.time}</p>
            </div>
            <span className={`order-status-badge badge-${order.status}`} style={{ padding: "6px 16px" }}>
              {order.status.toUpperCase()}
            </span>
          </div>

          <div className="estimated-time-box">
            <h4>Estimated delivery time</h4>
            <div className="time-val">25 mins</div>
          </div>

          <div className="timeline">
            <div className={`timeline-item ${["pending", "accepted", "preparing", "ready", "delivered"].includes(order.status) ? "active" : ""}`}>
              <div className="timeline-icon"><i className="fa-solid fa-check"></i></div>
              <h4>Order Placed</h4>
              <p>{order.status === "pending" ? "In progress..." : "Confirmed"}</p>
            </div>

            <div className={`timeline-item ${["accepted", "preparing", "ready", "delivered"].includes(order.status) ? "active" : ""}`}>
              <div className="timeline-icon"><i className="fa-solid fa-box"></i></div>
              <h4>Preparing</h4>
              <p>{order.status === "preparing" ? "Food is being cooked..." : ["ready", "delivered"].includes(order.status) ? "Food is ready" : ""}</p>
            </div>

            <div className={`timeline-item ${["ready", "delivered"].includes(order.status) ? "active" : ""}`}>
              <div className="timeline-icon"><i className="fa-solid fa-truck"></i></div>
              <h4>Out for Delivery</h4>
              <p>{["ready", "delivered"].includes(order.status) ? "Rider is on the way!" : ""}</p>
            </div>

            <div className={`timeline-item ${order.status === "delivered" ? "active" : ""}`}>
              <div className="timeline-icon"><i className="fa-solid fa-house"></i></div>
              <h4>Delivered</h4>
              <p>{order.status === "delivered" ? "Enjoy your meal!" : ""}</p>
            </div>
          </div>
        </div>
      )}

      <button
        className="primary-btn"
        style={{ background: "white", color: "var(--text-dark)", border: "1px solid #f3f4f6", width: "100%", padding: 18, marginTop: 20 }}
        onClick={() => router.push("/customer/location")}
      >
        Place New Order
      </button>

      <div className="view-switcher">
        <button className="switcher-btn active" onClick={() => router.push("/customer/location")}>Customer</button>
        <button className="switcher-btn" onClick={() => router.push("/vendor/dashboard")}>Vendor</button>
      </div>
    </div>
  );
}