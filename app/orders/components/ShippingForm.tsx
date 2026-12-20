"use client";
import { OrderUser, OrderForm } from "../lib/types";
import { useState } from "react";

function addHyphen(digits: string) {
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export default function ShippingForm({
  user,
  form,
  setForm,
}: {
  user: OrderUser;
  form: OrderForm;
  setForm: (form: OrderForm) => void;
}) {
  const [phone, setPhone] = useState(user.phone ?? "");
  return (
    <section className="mt-6 rounded-lg border p-4">
      <h2 className="font-semibold">배송 정보</h2>

      <label className="mt-3 block text-sm font-semibold">받는 사람</label>
      <input
        type="text"
        placeholder="이름"
        defaultValue={user.name}
        readOnly
        className="mt-1 w-full rounded-md border px-3 py-2"
      />
      <label className="mt-3 block text-sm font-semibold">연락처</label>
      <input
        type="tel"
        placeholder="010-0000-0000"
        value={addHyphen(phone)}
        onChange={(e) =>
          setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))
        }
        className="mt-1 w-full rounded-md border px-3 py-2"
      />
      <label className="mt-3 block text-sm font-semibold">주소</label>
      <input
        type="text"
        placeholder="주소"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
        className="mt-1 w-full rounded-md border px-3 py-2"
      />
      <label className="mt-3 block text-sm font-semibold">상세 주소</label>
      <input
        type="text"
        placeholder="동, 호수"
        value={form.detail}
        onChange={(e) => setForm({ ...form, detail: e.target.value })}
        className="mt-1 w-full rounded-md border px-3 py-2"
      />
    </section>
  );
}
