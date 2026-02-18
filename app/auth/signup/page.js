"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="login-container">
      <div className="top-nav">
        <button className="back-btn" onClick={() => router.push("/auth/landing")}> 
          <i className="fa-solid fa-arrow-left"></i>
        </button>
      </div>

      <div style={{ height: 60 }}></div>

      <div className="login-content">
        <h2>Sign Up</h2>

        <div className="input-group">
          <input type="text" placeholder="Name" />
        </div>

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

        <div className="input-group">
          <input type={showConfirm ? "text" : "password"} placeholder="Confirm Password" />
          <i
            className={`fa-regular ${showConfirm ? "fa-eye-slash" : "fa-eye"} input-icon`}
            onClick={() => setShowConfirm((prev) => !prev)}
            role="button"
            tabIndex={0}
          ></i>
        </div>

        <div className="checkbox-group">
          <input type="checkbox" id="terms" />
          <label htmlFor="terms">Yes, I agree to receive discounts, loyalty offers, and other updates.</label>
        </div>

        <button className="primary-btn" onClick={() => router.push("/customer/location")}>Create Account</button>

        <p className="auth-text">
          Already have an account?
          <span onClick={() => router.push("/auth/signin")} role="button" tabIndex={0}>Sign In</span>
        </p>
      </div>
    </div>
  );
}