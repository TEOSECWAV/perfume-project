"use client";

import OrderItemList from "@/components/orders/OrderItemList";
import PaymentSummary from "@/components/orders/PaymentSummary";
import ShippingForm from "@/components/orders/ShippingForm";
import { OrderItem, OrderUser } from "@/app/orders/lib/types";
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
    name: user.name ?? "",
    phone: user.phone ?? "",
    address: user.address ?? "",
    address_detail: user.address_detail ?? "",
  });
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    address: "",
    address_detail: "",
  });
  function validate() {
    const newErrors = {
      name: form.name.trim() === "" ? "이름을 입력해 주세요." : "",
      phone: form.phone === "" ? "전화번호를 입력해 주세요." : "",
      address: form.address.trim() === "" ? "주소를 입력해 주세요." : "",
      address_detail: "",
    };
    setErrors(newErrors);
    const firstEmptyId = newErrors.name
      ? "ship-name"
      : newErrors.phone
        ? "ship-phone"
        : newErrors.address
          ? "ship-address"
          : "";

    if (firstEmptyId) {
      const firstEmptyInput = document.querySelector<HTMLInputElement>(
        `#${firstEmptyId}`,
      );
      if (firstEmptyInput) {
        firstEmptyInput.focus();
      }
    }
    return (
      newErrors.name === "" &&
      newErrors.phone === "" &&
      newErrors.address === ""
    );
  }
  return (
    <main className="mx-auto w-full max-w-6xl p-6">
      <h1 className="text-2xl font-bold">주문서</h1>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <OrderItemList items={items} />
          <ShippingForm
            form={form}
            setForm={setForm}
            errors={errors}
            setErrors={setErrors}
          />
        </div>
        <div className="col-span-1">
          <PaymentSummary
            totalPrice={totalPrice}
            validate={validate}
            form={form}
            items={items}
          />
        </div>
      </div>
    </main>
  );
}
