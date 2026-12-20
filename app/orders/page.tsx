"use client";

import OrderItemList from "./components/OrderItemList";
import PaymentSummary from "./components/PaymentSummary";
import ShippingForm from "./components/ShippingForm";
import { OrderItem } from "./lib/types";
import { useState } from "react";

export default function OrderPage() {
  const items: OrderItem[] = [
    {
      product_id: 1,
      product_name: "잉글리쉬 페어 앤 프리지아 코롱",
      brand: "조 말론 런던",
      quantity: 2,
      unit_price: 245000,
      volume_ml: 100,
    },
    {
      product_id: 2,
      product_name: "미스 디올 오 드 퍼퓸",
      brand: "디올",
      quantity: 1,
      unit_price: 128000,
      volume_ml: 30,
    },
  ];

  const [form, setForm] = useState({
    name: "",
    phone: "",
    adress: "",
    detail: "",
  });
  const totalPrice = items.reduce(
    (sum, item) => sum + item.unit_price * item.quantity,
    0,
  );

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-bold">주문서</h1>
      <div className="mt-6 grid grid-cols-5 gap-6">
        <div className="col-span-3">
          <OrderItemList items={items} />
          <ShippingForm />
        </div>
        <div className="col-span-2">
          <PaymentSummary totalPrice={totalPrice} />
        </div>
      </div>
    </main>
  );
}
