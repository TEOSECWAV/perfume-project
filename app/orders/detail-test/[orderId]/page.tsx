import { pool } from "@/lib/db";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import styles from "./orderDetail.module.css";
import Link from "next/link";

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
// 주문목록 test URL
const LIST_URL = "/orders/detail-test";
const formatDate = (d: Date) =>
  d
    .toLocaleDateString("ko-KR", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
    .replace(/\. /g, ".")
    .replace(/\.$/, "");

const STATUS_LABEL: Record<string, string> = {
  PAID: "결제완료",
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  //  주문 1건 가져오기
  const { orderId } = await params;
  const id = Number(orderId);
  if (!Number.isInteger(id)) notFound();

  const cookie = await cookies();
  const email = cookie.get("userEmail")?.value;
  if (!email) redirect("/users");

  const orderResult = await pool.query(
    `SELECT o.order_id, o.user_name, o.shipping_address, o.address_detail, o.phone,
            o.order_status, o.ordered_at
            FROM orders o 
            JOIN users u ON u.user_id = o.user_id 
            WHERE o.order_id = $1 AND u.email = $2`,
    [id, email],
  );
  const order = orderResult.rows[0];
  if (!order) notFound();

  // 주문 상품 목록 가져오기
  const itemsResult = await pool.query(
    `SELECT oi.product_id, oi.quantity, oi.unit_price,
            p.product_name, p.brand, p.volume_ml, p.image_url
       FROM order_items oi
       JOIN products p ON p.product_id = oi.product_id
      WHERE oi.order_id = $1
      ORDER BY oi.order_item_id`,
    [id],
  );
  const items = itemsResult.rows;
  const totalPrice = items.reduce(
    (sum, item) => sum + Number(item.unit_price) * item.quantity,
    0,
  );
  return (
    <div className={styles.page}>
      <Link href={LIST_URL} className={styles.back}>
        ← 주문 내역으로
      </Link>
      <h1 className={styles.title}>주문 상세</h1>

      <div className={styles.head}>
        <p className={styles.orderInfo}>
          <span>{formatDate(order.ordered_at)}</span>
          <span>주문번호 {order.order_id}</span>
        </p>
        <span className={styles.badge}>
          {STATUS_LABEL[order.order_status] ?? order.order_status}
        </span>
      </div>

      <section className={styles.card}>
        <div className={styles.items}>
          {items.map((item) => (
            <div key={item.product_id} className={styles.itemRow}>
              <div className={styles.thumb}>
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.product_name}
                    className={styles.thumbImg}
                  />
                ) : (
                  <span>사진</span>
                )}
              </div>
              <p className={styles.itemText}>
                {item.product_name} · {item.volume_ml}ml · {item.quantity}개
              </p>
              <p className={styles.itemPrice}>
                {won(Number(item.unit_price) * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        <dl className={styles.summary}>
          <div className={styles.summaryRow}>
            <dt className={styles.summaryLabel}>받는 사람</dt>
            <dd className={styles.summaryValue}>
              {order.user_name} · {order.phone}
            </dd>
          </div>
          <div className={styles.summaryRow}>
            <dt className={styles.summaryLabel}>배송지</dt>
            <dd className={styles.summaryValue}>
              {order.shipping_address}
              {order.address_detail && ` ${order.address_detail}`}
            </dd>
          </div>
          <div className={styles.summaryRow}>
            <dt className={styles.summaryLabel}>결제 금액</dt>
            <dd className={`${styles.summaryValue} ${styles.totalValue}`}>
              {won(totalPrice)}
            </dd>
          </div>
        </dl>
      </section>

      <Link href={LIST_URL} className={styles.listButton}>
        주문 내역 목록으로
      </Link>
    </div>
  );
}
