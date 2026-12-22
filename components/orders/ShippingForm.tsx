"use client";
import { OrderUser, OrderForm } from "@/app/orders/lib/types";
import styles from "./styles/ShippingForm.module.css";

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
    <section className={styles.section}>
      <h2 className={styles.title}>배송 정보</h2>

      <label className={styles.label}>받는 사람</label>
      <input
        id="ship-name"
        type="text"
        placeholder="이름"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
      />
      {errors.name && <p className={styles.error}>{errors.name}</p>}
      <label className={styles.label}>연락처</label>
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
        className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
      />
      {errors.phone && <p className={styles.error}>{errors.phone}</p>}
      <label className={styles.label}>주소</label>
      <input
        id="ship-address"
        type="text"
        placeholder="주소"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
        className={`${styles.input} ${errors.address ? styles.inputError : ""}`}
      />
      {errors.address && <p className={styles.error}>{errors.address}</p>}
      <label className={styles.label}>상세 주소 (선택)</label>
      <input
        type="text"
        placeholder="동, 호수"
        value={form.address_detail}
        onChange={(e) => setForm({ ...form, address_detail: e.target.value })}
        className={`${styles.input} ${errors.address_detail ? styles.inputError : ""}`}
      />
    </section>
  );
}
