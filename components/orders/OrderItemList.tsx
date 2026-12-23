import { OrderItem } from "@/app/orders/lib/types";
import styles from "./styles/OrderItemList.module.css";

export default function OrderItemList({ items }: { items: OrderItem[] }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>주문 상품 확인</h2>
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
              "사진"
            )}
          </div>
          <div className={styles.info}>
            <p className={styles.name}>{item.product_name}</p>
            <p className={styles.sub}>
              {item.volume_ml}ml · {item.quantity}개
            </p>
          </div>
          <p className={styles.price}>
            {(item.unit_price * item.quantity).toLocaleString()}원
          </p>
        </div>
      ))}
    </section>
  );
}
