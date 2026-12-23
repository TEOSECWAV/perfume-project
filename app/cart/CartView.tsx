"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { changeQuantity, clearCart, removeItems } from "./action";

type CartItem = {
  cart_id: number;
  product_name: string;
  brand: string;
  price: number | string; // pg의 numeric 타입은 문자열로 옴
  volume_ml: number;
  image_url: string | null;
  quantity: number;
};

const SHIPPING_FEE = 0;
const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
const outline =
  "h-10 px-4 bg-white rounded-lg border border-zinc-800 text-zinc-800 text-lg font-bold disabled:opacity-40 overflow-hidden";

export default function CartView({ items }: { items: CartItem[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  // 처음에는 전부 선택된 상태
  const [checked, setChecked] = useState(() => items.map((i) => i.cart_id));

  const selected = items.filter((i) => checked.includes(i.cart_id));
  const selectedIds = selected.map((i) => i.cart_id);
  const allChecked = items.length > 0 && selected.length === items.length;

  // 금액은 state로 저장하지 않고 매번 계산
  const productTotal = selected.reduce(
    (sum, i) => sum + Number(i.price) * i.quantity,
    0,
  );
  const total = selected.length ? productTotal + SHIPPING_FEE : 0;

  const toggle = (id: number) =>
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const run = (action: () => Promise<void>) => startTransition(action);

  return (
    <div className="w-full px-4 py-8 sm:px-8 lg:px-10 lg:py-16 xl:px-20 bg-white flex flex-col gap-6 lg:gap-8 text-neutral-800 font-['Noto_Sans_KR']">
      <h1 className="text-2xl sm:text-3xl font-bold">장바구니</h1>
      <div className="w-full flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
        <div className="w-full min-w-0 lg:flex-1 rounded-xl border border-zinc-300 overflow-hidden">
          <div className="px-4 py-4 sm:px-6 sm:py-5 bg-neutral-100 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex items-center gap-3 text-lg font-bold">
              <input
                type="checkbox"
                className="size-6"
                checked={allChecked}
                onChange={() =>
                  setChecked(allChecked ? [] : items.map((i) => i.cart_id))
                }
              />
              전체 선택 ({selected.length}/{items.length})
            </label>
            <div className="flex gap-2">
              <button
                className={outline}
                disabled={isPending || selected.length === 0}
                onClick={() => run(() => removeItems(selectedIds))}
              >
                선택 삭제
              </button>
              <button
                className={outline}
                disabled={isPending || items.length === 0}
                onClick={() => {
                  if (confirm("장바구니를 모두 비울까요?")) run(clearCart);
                }}
              >
                장바구니 비우기
              </button>
            </div>
          </div>

          {items.length === 0 && (
            <p className="px-6 py-16 text-center text-neutral-500">
              장바구니가 비어 있어요.
            </p>
          )}

          {items.map((item) => (
            <div
              key={item.cart_id}
              className="px-4 py-4 sm:px-6 sm:py-5 border-t border-neutral-200 flex flex-wrap items-center gap-x-3 gap-y-4 2xl:flex-nowrap 2xl:gap-4"
            >
              <input
                type="checkbox"
                className="size-6 shrink-0"
                aria-label={`${item.product_name} 선택`}
                checked={checked.includes(item.cart_id)}
                onChange={() => toggle(item.cart_id)}
              />
              <div className="size-20 sm:size-28 shrink-0 bg-zinc-300 flex justify-center items-center overflow-hidden">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.product_name}
                    className="size-full object-cover"
                  />
                ) : (
                  <span className="text-neutral-500 text-xl">사진</span>
                )}
              </div>
              <div className="min-w-0 flex-1 flex flex-col gap-1.5 2xl:w-56 2xl:flex-none">
                <div className="text-lg sm:text-xl font-bold wrap-break-word">
                  {item.product_name}
                </div>
                <div className="text-neutral-500">
                  {item.brand} · {item.volume_ml}ml
                </div>
                <div className="text-zinc-600">
                  ml당 {won(Math.round(Number(item.price) / item.volume_ml))}
                </div>
              </div>
              <div className="w-full flex items-center justify-between gap-3 2xl:contents">
                <div className="flex">
                  <button
                    className="size-12 rounded-lg border border-zinc-800 text-lg font-bold disabled:opacity-40"
                    aria-label="수량 줄이기"
                    disabled={isPending || item.quantity <= 1}
                    onClick={() => run(() => changeQuantity(item.cart_id, -1))}
                  >
                    -
                  </button>
                  <div className="w-14 h-12 border border-neutral-400 flex justify-center items-center text-lg font-bold">
                    {item.quantity}
                  </div>
                  <button
                    className="size-12 rounded-lg border border-zinc-800 text-lg font-bold disabled:opacity-40"
                    aria-label="수량 늘리기"
                    disabled={isPending}
                    onClick={() => run(() => changeQuantity(item.cart_id, 1))}
                  >
                    +
                  </button>
                </div>
                <div className="text-lg sm:text-xl font-bold 2xl:w-36">
                  {won(Number(item.price) * item.quantity)}
                </div>
                <button
                  className={outline}
                  disabled={isPending}
                  onClick={() => run(() => removeItems([item.cart_id]))}
                >
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full lg:w-80 xl:w-96 lg:shrink-0 p-6 xl:p-8 bg-neutral-100 rounded-xl flex flex-col gap-5">
          <h2 className="text-xl font-bold">결제 예정 금액</h2>
          <div className="flex justify-between text-lg">
            <span className="text-zinc-600">상품 금액</span>
            <span className="font-bold">{won(productTotal)}</span>
          </div>
          <div className="flex justify-between text-lg">
            <span className="text-zinc-600">배송비</span>
            <span className="font-bold">{won(SHIPPING_FEE)}</span>
          </div>
          <div className="h-px bg-zinc-300" />
          <div className="flex justify-between items-center">
            <span className="text-zinc-600 text-lg">합계</span>
            <span className="text-3xl font-bold">{won(total)}</span>
          </div>
          <button
            className="h-14 bg-zinc-800 rounded-lg text-white text-lg font-bold disabled:opacity-40"
            disabled={isPending || selected.length === 0}
            onClick={() =>
              router.push(`/orders?cartIds=${selectedIds.join(",")}`)
            }
          >
            주문하기
          </button>
        </div>
      </div>
    </div>
  );
}
