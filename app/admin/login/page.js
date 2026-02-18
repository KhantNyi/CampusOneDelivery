"use client";

import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();

  return (
    <div className="container">
      <h2>Admin Login</h2>
      <input placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button onClick={() => router.push("/admin/dashboard")}>Login</button>
    </div>
  );
}