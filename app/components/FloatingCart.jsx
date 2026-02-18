"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getCart } from "@/lib/legacy";

export default function FloatingCart() {
  const router = useRouter();
  const pathname = usePathname();
  const [count, setCount] = useState(0);

  const hidden = useMemo(() => {
    if (!pathname) return true;
    if (pathname === "/") return true;
    if (pathname.startsWith("/auth")) return true;
    if (pathname.startsWith("/admin")) return true;
    if (pathname.startsWith("/vendor")) return true;
    if (pathname === "/customer/cart") return true;
    return false;
  }, [pathname]);

  useEffect(() => {
    const update = () => {
      const cart = getCart();
      const nextCount = cart.reduce((acc, item) => acc + (item.qty || 1), 0);
      setCount(nextCount);
    };

    update();

    const onUpdate = () => update();
    window.addEventListener("cartUpdated", onUpdate);
    window.addEventListener("storage", onUpdate);

    return () => {
      window.removeEventListener("cartUpdated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, [pathname]);

  if (hidden) return null;

  return (
    <div
      id="floatingCart"
      className="floating-cart-btn"
      onClick={() => router.push("/customer/cart")}
      role="button"
      aria-label="Open cart"
    >
      <i className="fa-solid fa-cart-shopping"></i>
      {count > 0 ? <div className="cart-badge">{count}</div> : null}
    </div>
  );
}