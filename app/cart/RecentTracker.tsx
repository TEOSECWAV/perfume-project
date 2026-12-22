"use client";

import { useEffect } from "react";
import { saveRecent } from "@/app/cart/action";

export default function RecentTracker({ productId }: { productId: number }) {
  useEffect(() => {
    saveRecent(productId);
  }, [productId]);
  return null;
}
