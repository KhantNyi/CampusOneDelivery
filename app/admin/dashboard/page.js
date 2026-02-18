"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  addVendor,
  getAllOrders,
  getAllVendors,
  removeVendor,
  toggleVendorStatus,
  updateVendor,
} from "@/lib/legacy";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [currentTab, setCurrentTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [vendors, setVendors] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [editVendorId, setEditVendorId] = useState("");
  const [vendorName, setVendorName] = useState("");
  const [vendorLoc, setVendorLoc] = useState("AU Mall");

  const refresh = () => {
    setOrders(getAllOrders());
    setVendors(getAllVendors());
  };

  useEffect(() => {
    refresh();
  }, []);

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
    const activeCount = vendors.filter((v) => v.active).length;
    const mallOrders = orders.filter((o) => {
      const v = vendors.find((vend) => vend.name === o.vendor);
      return v && v.location === "AU Mall";
    }).length;
    const plazaOrders = orders.filter((o) => {
      const v = vendors.find((vend) => vend.name === o.vendor);
      return v && v.location === "AU Plaza";
    }).length;
    const bookOrders = orders.filter((o) => {
      const v = vendors.find((vend) => vend.name === o.vendor);
      return v && v.location === "Bookstore";
    }).length;

    const max = Math.max(mallOrders, plazaOrders, bookOrders, 1);

    return {
      totalRevenue,
      activeCount,
      mallOrders,
      plazaOrders,
      bookOrders,
      mallPct: (mallOrders / max) * 100,
      plazaPct: (plazaOrders / max) * 100,
      bookPct: (bookOrders / max) * 100,
    };
  }, [orders, vendors]);

  const filteredOrders = useMemo(() => {
    if (currentTab === "active") return orders.filter((o) => o.status !== "delivered");
    if (currentTab === "completed") return orders.filter((o) => o.status === "delivered");
    return orders;
  }, [orders, currentTab]);

  const openVendorModal = () => {
    setEditVendorId("");
    setVendorName("");
    setVendorLoc("AU Mall");
    setShowModal(true);
  };

  const editVendorFlow = (id) => {
    const v = vendors.find((vend) => vend.id === id);
    if (!v) return;
    setEditVendorId(v.id);
    setVendorName(v.name);
    setVendorLoc(v.location);
    setShowModal(true);
  };

  const handleVendorSubmit = () => {
    if (!vendorName) {
      window.alert("Please enter shop name");
      return;
    }

    if (editVendorId) {
      updateVendor(editVendorId, vendorName, vendorLoc);
    } else {
      addVendor(vendorName, vendorLoc);
    }

    setShowModal(false);
    refresh();
  };

  const handleStatusToggle = (id) => {
    toggleVendorStatus(id);
    refresh();
  };

  const handleVendorDelete = (id) => {
    if (window.confirm("Are you sure you want to remove this vendor?")) {
      removeVendor(id);
      refresh();
    }
  };

  return (
    <div className="container" style={{ maxWidth: 1400, paddingBottom: 100 }}>
      <header className="dashboard-header">
        <div>
          <h1 className="page-title" style={{ textAlign: "left", fontSize: 32 }}>Admin Dashboard</h1>
          <p style={{ color: "var(--text-light)", marginTop: 5 }}>Campus One Delivery Overview</p>
        </div>
      </header>

      <div className="admin-grid-4">
        <div className="dashboard-stat-card">
          <div className="stat-info">
            <h4>Total Orders Today</h4>
            <div className="stat-value">{orders.length}</div>
            <div className="stat-trend pos">Up 12% from yesterday</div>
          </div>
          <div className="stat-icon orange">
            <i className="fa-solid fa-box"></i>
          </div>
        </div>
        <div className="dashboard-stat-card">
          <div className="stat-info">
            <h4>Active Vendors</h4>
            <div className="stat-value">{stats.activeCount}</div>
          </div>
          <div className="stat-icon blue">
            <i className="fa-solid fa-shop"></i>
          </div>
        </div>
        <div className="dashboard-stat-card">
          <div className="stat-info">
            <h4>Revenue Today</h4>
            <div className="stat-value">{stats.totalRevenue} THB</div>
            <div className="stat-trend pos">Up 5% from yesterday</div>
          </div>
          <div className="stat-icon green">
            <i className="fa-solid fa-dollar-sign"></i>
          </div>
        </div>
        <div className="dashboard-stat-card">
          <div className="stat-info">
            <h4>Avg Delivery Time</h4>
            <div className="stat-value">22 min</div>
            <div className="stat-trend pos">Down 2 min faster</div>
          </div>
          <div className="stat-icon" style={{ background: "#fff5f5", color: "#ef4444" }}>
            <i className="fa-regular fa-clock"></i>
          </div>
        </div>
      </div>

      <h3 style={{ marginTop: 20, fontWeight: 600, marginBottom: 20 }}>Location Performance</h3>

      <div className="admin-location-list" style={{ marginTop: 0, marginBottom: 40 }}>
        <div className="location-perf-card">
          <h4>AU Mall</h4>
          <div className="perf-value">{stats.mallOrders} orders</div>
          <div className="perf-progress-bg" style={{ marginTop: 15 }}>
            <div className="perf-progress-fill" style={{ width: stats.mallPct + "%" }}></div>
          </div>
        </div>
        <div className="location-perf-card">
          <h4>AU Plaza</h4>
          <div className="perf-value">{stats.plazaOrders} orders</div>
          <div className="perf-progress-bg" style={{ marginTop: 15 }}>
            <div className="perf-progress-fill" style={{ width: stats.plazaPct + "%", background: "#3b82f6" }}></div>
          </div>
        </div>
        <div className="location-perf-card">
          <h4>Bookstore</h4>
          <div className="perf-value">{stats.bookOrders} orders</div>
          <div className="perf-progress-bg" style={{ marginTop: 15 }}>
            <div className="perf-progress-fill" style={{ width: stats.bookPct + "%", background: "#22c55e" }}></div>
          </div>
        </div>
      </div>

      <div className="admin-tabs">
        <button className={`admin-tab-btn ${currentTab === "orders" ? "active" : ""}`} onClick={() => setCurrentTab("orders")}>Orders Management</button>
        <button className={`admin-tab-btn ${currentTab === "vendors" ? "active" : ""}`} onClick={() => setCurrentTab("vendors")}>Vendor Management</button>
        <button className={`admin-tab-btn ${currentTab === "active" ? "active" : ""}`} onClick={() => setCurrentTab("active")}>Active Orders</button>
        <button className={`admin-tab-btn ${currentTab === "completed" ? "active" : ""}`} onClick={() => setCurrentTab("completed")}>Completed</button>
      </div>

      <div style={{ marginTop: 20 }}>
        {currentTab === "vendors" ? (
          <>
            <button className="primary-btn" style={{ marginBottom: 20, width: "fit-content" }} onClick={openVendorModal}>
              + Add New Vendor
            </button>
            <div className="admin-vendor-grid">
              {vendors.map((v) => (
                <div className="admin-vendor-card" key={v.id}>
                  <div className="vendor-card-head">
                    <div>
                      <h3>{v.name}</h3>
                      <p>{v.location}</p>
                    </div>
                    <span className={`order-status-badge ${v.active ? "badge-ready" : "badge-pending"}`} style={{ fontSize: 10 }}>
                      {v.active ? "Active" : "Disabled"}
                    </span>
                  </div>
                  <div className="vendor-metrics">
                    <div className="metric-item">
                      <span className="metric-label">Total Orders</span>
                      <span className="metric-val">{orders.filter((o) => o.vendor === v.name).length}</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-label">Rating</span>
                      <span className="metric-val">{v.rating} Rating</span>
                    </div>
                  </div>
                  <div className="vendor-card-foot" style={{ marginTop: 15, borderTop: "1px solid #f3f4f6", paddingTop: 15, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 10 }}>
                      <i className="fa-solid fa-pen" style={{ cursor: "pointer", color: "#9ca3af" }} onClick={() => editVendorFlow(v.id)}></i>
                      <i className="fa-solid fa-trash" style={{ cursor: "pointer", color: "#ef4444" }} onClick={() => handleVendorDelete(v.id)}></i>
                    </div>
                    <label className="switch">
                      <input type="checkbox" checked={v.active} onChange={() => handleStatusToggle(v.id)} />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Vendor</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((o) => (
                  <tr key={o.id}>
                    <td style={{ fontWeight: 600, color: "var(--primary-color)" }}>{o.id}</td>
                    <td>{o.vendor}</td>
                    <td>{o.customer}</td>
                    <td>{o.total} THB</td>
                    <td><span className={`order-status-badge badge-${o.status}`}>{o.status}</span></td>
                    <td>{o.time}</td>
                  </tr>
                ))}
                {filteredOrders.length === 0 ? (
                  <tr><td colSpan={6} style={{ textAlign: "center", padding: 20 }}>No orders found</td></tr>
                ) : null}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal ? (
        <div className="modal" style={{ display: "flex", position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", zIndex: 1000, alignItems: "center", justifyContent: "center" }}>
          <div className="modal-content" style={{ background: "white", padding: 30, borderRadius: 12, width: 400, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}>
            <h3 style={{ marginBottom: 20 }}>{editVendorId ? "Edit Vendor" : "Add New Vendor"}</h3>
            <input type="hidden" value={editVendorId} />
            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5, fontSize: 14, fontWeight: 500 }}>Shop Name</label>
              <input
                type="text"
                value={vendorName}
                onChange={(e) => setVendorName(e.target.value)}
                style={{ width: "100%", padding: 10, border: "1px solid #e5e7eb", borderRadius: 6 }}
              />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", marginBottom: 5, fontSize: 14, fontWeight: 500 }}>Location</label>
              <select
                value={vendorLoc}
                onChange={(e) => setVendorLoc(e.target.value)}
                style={{ width: "100%", padding: 10, border: "1px solid #e5e7eb", borderRadius: 6 }}
              >
                <option>AU Mall</option>
                <option>AU Plaza</option>
                <option>Bookstore</option>
              </select>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="secondary-btn" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
              <button className="checkout-btn" style={{ flex: 1, marginTop: 0 }} onClick={handleVendorSubmit}>Save Vendor</button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="view-switcher">
        <button className="switcher-btn" onClick={() => router.push("/customer/location")}>Customer</button>
        <button className="switcher-btn" onClick={() => router.push("/vendor/dashboard")}>Vendor</button>
        <button className="switcher-btn active" onClick={() => router.push("/admin/dashboard")}>Admin</button>
      </div>
    </div>
  );
}