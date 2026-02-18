"use client";

import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="login-container">
      <div className="login-hero">
        <img src="/img/logo.jpg" alt="Campus Delivery Logo" className="hero-logo" />
      </div>

      <div className="login-content" style={{ maxWidth: 800 }}>
        <button className="primary-btn" onClick={() => router.push("/auth/signin")}>Sign In</button>
        <div style={{ fontSize: 24, margin: "20px 0", color: "#111" }}>Or</div>
        <button className="primary-btn" onClick={() => router.push("/auth/signup")}>Sign Up</button>
      </div>
    </div>
  );
}