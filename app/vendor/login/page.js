"use client";

import { useRouter } from "next/navigation";

export default function VendorLoginPage() {
  const router = useRouter();

  return (
    <div className="container">
      <h2>Vendor Login</h2>
      <input placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button onClick={() => router.push("/vendor/dashboard")}>Login</button>
    </div>
  );
}