"use client";

import OrderItemList from "./OrderItemList";
import PaymentSummary from "./PaymentSummary";
import ShippingForm from "./ShippingForm";
import { OrderItem, OrderUser } from "../lib/types";
import { useState } from "react";

export default function OrderClient({
  items,
  totalPrice,
  user,
}: {
  items: OrderItem[];
  totalPrice: number;
  user: OrderUser;
}) {
  const [form, setForm] = useState({
    phone: user.phone ?? "",
    address: user.address ?? "",
    detail: "",
  });
  function validate() {
    return (
      form.phone !== "" &&
      form.address.trim() !== "" &&
      form.detail.trim() !== ""
    );
  }
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-bold">주문서</h1>
      <div className="mt-6 grid grid-cols-5 gap-6">
        <div className="col-span-3">
          <OrderItemList items={items} />
          <ShippingForm user={user} form={form} setForm={setForm} />
        </div>
        <div className="col-span-2">
          <PaymentSummary totalPrice={totalPrice} validate={validate} />
        </div>
      </div>
    </main>
  );
}
