import { pool } from "@/lib/db";
import { cookies } from "next/headers";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import styles from "./orderComplete.module.css";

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
    <main className={styles.main}>
      <h1 className={styles.title}>주문이 완료됐어요</h1>
      <p className={styles.orderNo}>주문번호 {orderId}</p>

      <section className={styles.card}>
        <div className={styles.row}>
          <span className={styles.label}>주문 상품</span>
          <span className={styles.value}>
            {first?.product_name ?? "상품 정보 없음"}
            {items.length > 1 && ` 외 ${items.length - 1}개`}
          </span>
        </div>
        <div className={styles.row}>
          <span className={styles.label}>받는 사람</span>
          <span className={`${styles.value} ${styles.valueRight}`}>
            {order.user_name}
          </span>
        </div>
        <div className={styles.row}>
          <span className={styles.label}>배송지</span>
          <span className={`${styles.value} ${styles.valueRight}`}>
            {order.shipping_address}
            {order.address_detail && ` ${order.address_detail}`}
          </span>
        </div>
        <div className={styles.divider} />
        <div className={styles.row}>
          <span className={styles.label}>결제 금액</span>
          <span className={styles.total}>{won(totalPrice)}</span>
        </div>
      </section>
      <div className={styles.actions}>
        <Link href="/users/mypage/orders" className={styles.outlineButton}>
          주문 내역 보기
        </Link>
        <Link href="/" className={styles.fillButton}>
          쇼핑 계속하기
        </Link>
      </div>
    </main>
  );
}
