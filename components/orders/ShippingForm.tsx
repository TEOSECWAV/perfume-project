"use client";
import { OrderUser, OrderForm } from "@/app/orders/lib/types";

function addHyphen(digits: string) {
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export default function ShippingForm({
  form,
  setForm,
  errors,
  setErrors,
}: {
  form: OrderForm;
  setForm: (form: OrderForm) => void;
  errors: OrderForm;
  setErrors: (errors: OrderForm) => void;
}) {
  return (
    <section className="mt-6 rounded-lg border p-4">
      <h2 className="font-semibold">배송 정보</h2>

      <label className="mt-3 block text-sm font-semibold">받는 사람</label>
      <input
        id="ship-name"
        type="text"
        placeholder="이름"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className={`mt-1 w-full rounded-md border px-3 py-2 ${errors.name ? "border-red-600" : ""}`}
      />
      {errors.name && (
        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
      )}
      <label className="mt-3 block text-sm font-semibold">연락처</label>
      <input
        id="ship-phone"
        type="tel"
        placeholder="010-0000-0000"
        value={addHyphen(form.phone)}
        onChange={(e) => {
          setForm({
            ...form,
            phone: e.target.value.replace(/\D/g, "").slice(0, 11),
          });
          setErrors({ ...errors, phone: "" });
        }}
        className={`mt-1 w-full rounded-md border px-3 py-2 ${errors.phone ? "border-red-600" : ""}`}
      />
      {errors.phone && (
        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
      )}
      <label className="mt-3 block text-sm font-semibold">주소</label>
      <input
        id="ship-address"
        type="text"
        placeholder="주소"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
        className={`mt-1 w-full rounded-md border px-3 py-2 ${errors.address ? "border-red-600" : ""}`}
      />
      {errors.address && (
        <p className="mt-1 text-xs text-red-600">{errors.address}</p>
      )}
      <label className="mt-3 block text-sm font-semibold">
        상세 주소 (선택)
      </label>
      <input
        type="text"
        placeholder="동, 호수"
        value={form.address_detail}
        onChange={(e) => setForm({ ...form, address_detail: e.target.value })}
        className={`mt-1 w-full rounded-md border px-3 py-2 ${errors.address_detail ? "border-red-600" : ""}`}
      />
    </section>
  );
}
