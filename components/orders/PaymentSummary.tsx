"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { OrderItem, OrderForm } from "@/app/orders/lib/types";
import createOrder from "@/app/orders/action";
import styles from "./styles/PaymentSummary.module.css";
export default function PaymentSummary({
  totalPrice,
  validate,
  form,
  items,
}: {
  totalPrice: number;
  validate: () => boolean;
  form: OrderForm;
  items: OrderItem[];
}) {
  const shippingFee = 0;
  const [pay, setPay] = useState(false);
  const router = useRouter();
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>결제 금액</h2>

      <div className={styles.priceRow}>
        <span>상품 금액</span>
        <span>{totalPrice.toLocaleString()}원</span>
      </div>

      <div className={styles.feeRow}>
        <span>배송비</span>
        <span>{shippingFee.toLocaleString()}원</span>
      </div>

      <div className={styles.totalRow}>
        <span>합계</span>
        <span className={styles.totalPrice}>
          {(totalPrice + shippingFee).toLocaleString()}원
        </span>
      </div>
      <button
        disabled={pay}
        onClick={async () => {
          if (!validate()) return;
          setPay(true);
          const orderId = await createOrder(form, items);
          router.push("/orders/order-complete/" + orderId);
        }}
        className={styles.payButton}
      >
        {pay ? "결제 중..." : "결제"}
      </button>

      <button className={styles.cancelButton}>취소</button>
    </section>
  );
}
