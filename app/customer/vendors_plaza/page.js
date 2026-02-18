"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllVendors, setSelectedVendor } from "@/lib/legacy";

export default function VendorsPlazaPage() {
  const router = useRouter();
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    setVendors(getAllVendors().filter((v) => v.location === "AU Plaza" && v.active));
  }, []);

  const handleSelect = (name) => {
    setSelectedVendor(name);
    router.push("/customer/menu");
  };

  return (
    <div className="container">
      <div className="top-nav">
        <div className="page-title" style={{ margin: 0 }}>Au Plaza</div>
      </div>

      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 20, textAlign: "center" }}>
        Select a shop to view menu
      </p>

      <div className="vendor-grid">
        {vendors.map((v) => (
          <div className="vendor-card" key={v.id} onClick={() => handleSelect(v.name)} role="button" tabIndex={0}>
            <div className="vendor-info">
              <h3>{v.name}</h3>
              <p>{v.rating} Rating</p>
            </div>
            <div className="vendor-action">View Menu</div>
          </div>
        ))}
      </div>
    </div>
  );
}