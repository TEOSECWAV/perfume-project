"use client";
import { useState } from "react";

export default function PaymentSummary({
  totalPrice,
  validate,
}: {
  totalPrice: number;
  validate: () => boolean;
}) {
  const shippingFee = 0;
  const [pay, setPay] = useState(false);
  return (
    <section className="rounded-lg bg-gray-100 p-4">
      <h2 className="font-semibold">결제 금액</h2>

      <div className="mt-3 flex justify-between text-sm">
        <span>상품 금액</span>
        <span>{totalPrice.toLocaleString()}원</span>
      </div>

      <div className="mt-2 flex justify-between text-sm">
        <span>배송비</span>
        <span>{shippingFee.toLocaleString()}원</span>
      </div>

      <div className="mt-4 flex justify-between border-t pt-4">
        <span>합계</span>
        <span className="text-xl font-bold">
          {(totalPrice + shippingFee).toLocaleString()}원
        </span>
      </div>
      <button
        disabled={pay}
        onClick={() => {
          if (!validate()) return;
          setPay(true);
        }}
        className="mt-4 w-full rounded-md bg-gray-800 py-3 font-semibold text-white
        disabled:bg-gray-400"
      >
        {pay ? "결제 중..." : "결제"}
      </button>

      <button className="mt-3 w-full rounded-md bg-red-600 py-3 font-semibold text-white">
        취소
      </button>
    </section>
  );
}
