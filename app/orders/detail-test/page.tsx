import { pool } from "@/lib/db";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import styles from "./orderList.module.css";

const DETAIL_URL = "/orders/detail-test";

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

const formatDate = (d: Date) =>
  d
    .toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" })
    .replaceAll("-", ".");

const STATUS_LABEL: Record<string, string> = {
  PAID: "결제완료",
  SHIPPING: "배송중",
  DELIVERD: "배송완료",
};

export default async function OrderListPage() {
  const cookie = await cookies();
  const email = cookie.get("userEmail")?.value;
  if (!email) redirect("/users");

  const result = await pool.query(
    `SELECT o.order_id, o.order_status, o.ordered_at
       FROM orders o
       JOIN users u ON u.user_id = o.user_id
      WHERE u.email = $1
      ORDER BY o.ordered_at DESC`,
    [email],
  );
  const orders = result.rows;

  const orderIds = orders.map((order) => order.order_id);
  const itemsResult = await pool.query(
    `SELECT oi.order_id, oi.quantity, oi.unit_price,
            p.product_name, p.image_url
       FROM order_items oi
       JOIN products p ON p.product_id = oi.product_id
      WHERE oi.order_id = ANY($1::int[])
      ORDER BY oi.order_id, oi.order_item_id`,
    [orderIds],
  );
  const allItems = itemsResult.rows;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>주문 내역</h1>
      {orders.length === 0 && (
        <p className={styles.empty}>주문 내역이 없어요.</p>
      )}
      <div className={styles.list}>
        {orders.map((order) => {
          const items = allItems.filter(
            (item) => Number(item.order_id) === Number(order.order_id),
          );
          const first = items[0];
          const total = items.reduce(
            (sum, item) => sum + Number(item.unit_price) * item.quantity,
            0,
          );
          return (
            <article key={order.order_id} className={styles.card}>
              <div className={styles.head}>
                <p className={styles.orderInfo}>
                  <span>{formatDate(order.ordered_at)}</span>
                  <span>주문번호 {order.order_id}</span>
                </p>
                <span className={styles.badge}>
                  {STATUS_LABEL[order.order_status] ?? order.order_status}
                </span>
              </div>
              <div className={styles.body}>
                <div className={styles.thumb}>
                  {first?.image_url ? (
                    <img
                      src={first.image_url}
                      alt={first.product_name}
                      className={styles.thumbImg}
                    />
                  ) : (
                    <span>사진</span>
                  )}
                </div>
                <div className={styles.info}>
                  <p className={styles.name}>
                    {first?.product_name ?? "상품 정보 없음"}
                    {items.length > 1 && ` 외 ${items.length - 1}개`}
                  </p>
                  <p className={styles.price}>{won(total)}</p>
                </div>
                <Link
                  href={`${DETAIL_URL}/${order.order_id}`}
                  className={styles.detailButton}
                >
                  주문 상세
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
