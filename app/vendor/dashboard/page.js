"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllOrders, getAllVendors, updateOrderStatus } from "@/lib/legacy";

export default function VendorDashboardPage() {
  const router = useRouter();
  const [vendors, setVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState("");
  const [currentFilter, setCurrentFilter] = useState("pending");
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const v = getAllVendors();
    setVendors(v);
    if (v.length > 0) {
      setSelectedVendor(v[0].name);
    }
  }, []);

  useEffect(() => {
    const load = () => {
      if (!selectedVendor) return;
      const all = getAllOrders();
      const vendorOrders = all.filter((o) => o.vendor === selectedVendor);
      setOrders(vendorOrders);
    };

    load();
    const id = window.setInterval(load, 3000);
    return () => window.clearInterval(id);
  }, [selectedVendor]);

  const stats = useMemo(() => {
    const pending = orders.filter((o) => o.status === "pending").length;
    const active = orders.filter((o) => ["accepted", "preparing"].includes(o.status)).length;
    const revenue = orders.reduce((acc, o) => acc + o.total, 0);
    return { pending, active, revenue };
  }, [orders]);

  const filtered = useMemo(() => orders.filter((o) => o.status === currentFilter), [orders, currentFilter]);

  const changeStatus = (id, status) => {
    updateOrderStatus(id, status);
    const all = getAllOrders();
    setOrders(all.filter((o) => o.vendor === selectedVendor));
  };

  const locations = ["AU Mall", "AU Plaza", "Bookstore"];

  return (
    <div className="container">
      <header className="dashboard-header" style={{ alignItems: "center", marginBottom: 30 }}>
        <div>
          <h1 className="page-title" style={{ textAlign: "left", fontSize: 32 }}>Vendor Dashboard</h1>
          <p id="activeVendorName" style={{ color: "var(--text-light)", marginTop: 5 }}>{selectedVendor || ""}</p>
        </div>
        <select
          className="vendor-shop-select"
          value={selectedVendor}
          onChange={(e) => setSelectedVendor(e.target.value)}
        >
          {locations.map((loc) => {
            const locVendors = vendors.filter((v) => v.location === loc);
            if (!locVendors.length) return null;
            return (
              <optgroup key={loc} label={loc}>
                {locVendors.map((v) => (
                  <option key={v.id} value={v.name}>{v.name}</option>
                ))}
              </optgroup>
            );
          })}
        </select>
      </header>

      <div className="stats-grid">
        <div className="dashboard-stat-card">
          <div className="stat-info">
            <h4>Pending Orders</h4>
            <div className="stat-value">{stats.pending}</div>
          </div>
          <div className="stat-icon">
            <i className="fa-regular fa-clock"></i>
          </div>
        </div>
        <div className="dashboard-stat-card">
          <div className="stat-info">
            <h4>Active Orders</h4>
            <div className="stat-value">{stats.active}</div>
          </div>
          <div className="stat-icon blue">
            <i className="fa-solid fa-box"></i>
          </div>
        </div>
        <div className="dashboard-stat-card">
          <div className="stat-info">
            <h4>Todays Revenue</h4>
            <div className="stat-value">{stats.revenue} THB</div>
          </div>
          <div className="stat-icon green">
            <i className="fa-solid fa-dollar-sign"></i>
          </div>
        </div>
      </div>

      <div className="dashboard-tabs">
        {[
          "pending",
          "accepted",
          "preparing",
          "ready",
        ].map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${currentFilter === tab ? "active" : ""}`}
            onClick={() => setCurrentFilter(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="orders-list" style={{ marginTop: 20 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", color: "#9ca3af", padding: 50 }}>No {currentFilter} orders</div>
        ) : (
          filtered.map((order) => (
            <div className="vendor-order-card" key={order.id}>
              <div className="order-card-header">
                <div className="order-id">Order ID: {order.id}</div>
                <span className={`order-status-badge badge-${order.status}`}>{order.status.toUpperCase()}</span>
              </div>
              <div className="order-meta">
                <span><i className="fa-regular fa-clock"></i> {order.time}</span>
                <span><i className="fa-regular fa-user"></i> {order.customer}</span>
              </div>
              <div className="order-items-list">
                {order.items.map((item) => (
                  <div className="item-row" key={item.name}>
                    <span>{item.qty}x {item.name}</span>
                    <span>{item.price * item.qty} THB</span>
                  </div>
                ))}
                <div className="item-row" style={{ fontWeight: 700, borderTop: "1px solid #f3f4f6", paddingTop: 10, marginTop: 10 }}>
                  <span>Total (Inc. Fee)</span>
                  <span>{order.total} THB</span>
                </div>
              </div>
              <div className="order-card-footer">
                {order.status === "pending" ? (
                  <>
                    <button className="secondary-btn" style={{ borderColor: "#ef4444", color: "#ef4444", flex: 1 }}>Reject</button>
                    <button className="checkout-btn" style={{ marginTop: 0, flex: 1 }} onClick={() => changeStatus(order.id, "accepted")}>Accept Order</button>
                  </>
                ) : null}
                {order.status === "accepted" ? (
                  <button className="checkout-btn" style={{ marginTop: 0, width: "100%" }} onClick={() => changeStatus(order.id, "preparing")}>Start Preparing</button>
                ) : null}
                {order.status === "preparing" ? (
                  <button className="checkout-btn" style={{ marginTop: 0, width: "100%" }} onClick={() => changeStatus(order.id, "ready")}>Mark as Ready</button>
                ) : null}
                {order.status === "ready" ? (
                  <button className="checkout-btn" style={{ marginTop: 0, width: "100%", background: "#22c55e" }} onClick={() => changeStatus(order.id, "delivered")}>Order Picked Up</button>
                ) : null}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="view-switcher">
        <button className="switcher-btn" onClick={() => router.push("/customer/location")}>Customer</button>
        <button className="switcher-btn active" onClick={() => router.push("/vendor/dashboard")}>Vendor</button>
        <button className="switcher-btn" onClick={() => router.push("/admin/dashboard")}>Admin</button>
      </div>
    </div>
  );
}