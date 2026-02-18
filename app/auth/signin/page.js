"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-container">
      <div className="top-nav">
        <button className="back-btn" onClick={() => router.push("/auth/landing")}> 
          <i className="fa-solid fa-arrow-left"></i>
        </button>
      </div>

      <div style={{ height: 60 }}></div>

      <div className="login-content">
        <h2>Sign In</h2>

        <div className="input-group">
          <input type="email" placeholder="Email" />
        </div>

        <div className="input-group">
          <input type={showPassword ? "text" : "password"} placeholder="Password" />
          <i
            className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"} input-icon`}
            onClick={() => setShowPassword((prev) => !prev)}
            role="button"
            tabIndex={0}
          ></i>
        </div>

        <div className="forgot-link">
          <span>Forgot password?</span>
        </div>

        <button className="primary-btn" onClick={() => router.push("/customer/location")}>Sign In</button>

        <p className="auth-text">
          Need an account?
          <span onClick={() => router.push("/auth/signup")} role="button" tabIndex={0}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}