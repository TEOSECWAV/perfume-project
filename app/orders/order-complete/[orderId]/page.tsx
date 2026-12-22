import { pool } from "@/lib/db";
import { cookies } from "next/headers";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

export default async function CompletePage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const id = Number(orderId);
  if (!Number.isInteger(id)) notFound();

  const cookie = await cookies();
  const email = cookie.get("userEmail")?.value;
  if (!email) redirect("/users");

  const orderResult = await pool.query(
    `SELECT o.order_id, o.user_name, o.shipping_address, o.address_detail
       FROM orders o
       JOIN users u ON u.user_id = o.user_id
      WHERE o.order_id = $1 AND u.email = $2`,
    [id, email],
  );
  const order = orderResult.rows[0];
  if (!order) notFound();

  const itemsResult = await pool.query(
    `SELECT oi.quantity, oi.unit_price, p.product_name
       FROM order_items oi
       JOIN products p ON p.product_id = oi.product_id
      WHERE oi.order_id = $1
      ORDER BY oi.order_item_id`,
    [id],
  );
  const items = itemsResult.rows;
  const first = items[0];
  const totalPrice = items.reduce(
    (sum, item) => sum + Number(item.unit_price) * item.quantity,
    0,
  );

  return (
    <main className="mx-auto w-full max-w-5xl p-6 text-center">
      <h1 className="mt-16 text-3xl font-bold">주문이 완료됐어요</h1>
      <p className="mt-3 text-gray-600">주문번호 {orderId}</p>

      <section className="mx-auto mt-8 flex w-full max-w-3xl flex-col gap-4 rounded-xl bg-neutral-100 p-8 text-left">
        <div className="flex items-center justify-between">
          <span className="shrink-0 text-lg text-zinc-600">주문 상품</span>
          <span className="text-lg font-bold text-neutral-800">
            {first?.product_name ?? "상품 정보 없음"}
            {items.length > 1 && ` 외 ${items.length - 1}개`}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="shrink-0 text-lg text-zinc-600">받는 사람</span>
          <span className="min-w-0 wrap-break-word text-right text-lg font-bold text-neutral-800">
            {order.user_name}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="shrink-0 text-lg text-zinc-600">배송지</span>
          <span className="min-w-0 wrap-break-word text-right text-lg font-bold text-neutral-800">
            {order.shipping_address}
            {order.address_detail && ` ${order.address_detail}`}
          </span>
        </div>
        <div className="h-px w-full bg-zinc-300" />
        <div className="flex items-center justify-between gap-4">
          <span className="shrink-0 text-lg text-zinc-600">결제 금액</span>
          <span className="text-2xl font-bold text-neutral-800 sm:text-3xl">
            {won(totalPrice)}
          </span>
        </div>
      </section>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/users/mypage/orders"
          className="rounded-md border border-gray-800 px-16 py-3 font-semibold"
        >
          주문 내역 보기
        </Link>
        <Link
          href="/"
          className="rounded-md bg-gray-800 px-16 py-3 font-semibold text-white"
        >
          쇼핑 계속하기
        </Link>
      </div>
    </main>
  );
}
