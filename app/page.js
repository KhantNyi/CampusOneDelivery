"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="login-container">
      <div className="login-hero">
        <img src="/img/logo.jpg" alt="Campus Delivery Logo" className="hero-logo" />
      </div>

      <div className="login-content" style={{ maxWidth: 800 }}>
        <h1>Lets get started</h1>

        <button className="primary-btn" onClick={() => router.push("/auth/landing")}>Continue -&gt;</button>

        <div className="dual-login-footer">
          <div className="login-option" onClick={() => router.push("/vendor/dashboard")}
            role="button" tabIndex={0}>
            <h3>Vendors Login</h3>
            <p>For shops owners only</p>
          </div>
          <div className="login-option" onClick={() => router.push("/admin/dashboard")}
            role="button" tabIndex={0}>
            <h3>Admin Login</h3>
            <p>Authorized staffs only</p>
          </div>
        </div>
      </div>
    </div>
  );
}