"use client";

import { useRouter } from "next/navigation";
import { getCurrentOrderId, setSelectedVendor } from "@/lib/legacy";

export default function LocationPage() {
  const router = useRouter();

  const switchToCustomer = () => {
    const current = getCurrentOrderId();
    if (current) router.push("/customer/tracking");
    else router.push("/customer/location");
  };

  const goToBookstore = () => {
    setSelectedVendor("BookStore");
    router.push("/customer/menu_bookstore");
  };

  return (
    <div className="container" style={{ maxWidth: 1400, padding: 20 }}>
      <div style={{ textAlign: "left", marginBottom: 20 }}>
        <button
          className="back-btn"
          onClick={() => router.push("/")}
          style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer" }}
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
      </div>

      <div className="banner-placeholder">
        <img src="/img/logo.jpg" alt="Logo" />
      </div>

      <div className="news-section">
        <div className="news-header">
          <h3>Whats New</h3>
        </div>
        <div className="news-carousel">
          <div className="news-card" style={{ backgroundImage: "url('/img/Thai_omemlte.jpg')" }}>
            <div className="news-info">
              <h4>Chefs Special</h4>
              <p>Try the new Thai Omlette!</p>
            </div>
          </div>
          <div className="news-card" style={{ backgroundImage: "url('/img/Tom_yam_kung_maenam.jpg')" }}>
            <div className="news-info">
              <h4>River Prawn Feast</h4>
              <p>Fresh Tom Yum Kung available now.</p>
            </div>
          </div>
          <div className="news-card" style={{ backgroundImage: "url('/img/backpack.jpg')" }}>
            <div className="news-info">
              <h4>Back to School</h4>
              <p>New backpacks and stationary in store!</p>
            </div>
          </div>
          <div className="news-card" style={{ backgroundImage: "url('/img/Blueberry-Pancakes.jpg')" }}>
            <div className="news-info">
              <h4>Weekend Brunch</h4>
              <p>50% off on all Blueberry Pancakes.</p>
            </div>
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: 32, fontWeight: 800, textAlign: "left", margin: "20px 0 30px" }}>Choose Location</h2>

      <div className="location-grid-v2">
        <div
          className="location-card-v2"
          onClick={() => router.push("/customer/vendors")}
          style={{ backgroundImage: "url('/img/Au_mall.jpg')" }}
          role="button"
          tabIndex={0}
        >
          <span>Au Mall</span>
        </div>
        <div
          className="location-card-v2"
          onClick={() => router.push("/customer/vendors_plaza")}
          style={{ backgroundImage: "url('/img/Au_plaza.jpg')" }}
          role="button"
          tabIndex={0}
        >
          <span>Au Plaza</span>
        </div>
        <div
          className="location-card-v2"
          onClick={goToBookstore}
          style={{ backgroundImage: "url('/img/Bookstore.jpg')" }}
          role="button"
          tabIndex={0}
        >
          <span>BookStore</span>
        </div>
      </div>

      <div className="view-switcher">
        <button className="switcher-btn active" onClick={switchToCustomer}>Customer</button>
        <button className="switcher-btn" onClick={() => router.push("/vendor/dashboard")}>Vendor</button>
        <button className="switcher-btn" onClick={() => router.push("/admin/dashboard")}>Admin</button>
      </div>
    </div>
  );
}