import { OrderItem } from "@/app/orders/lib/types";

export default function OrderItemList({ items }: { items: OrderItem[] }) {
  return (
    <section className="rounded-lg border p-4">
      <h2 className="font-semibold">주문 상품 확인</h2>
      {items.map((item) => (
        <div key={item.product_id} className="mt-3 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center bg-gray-200 text-xs text-gray-500">
            {item.image_url ? (
              <img
                src={item.image_url}
                alt={item.product_name}
                className="size-full object-cover"
              />
            ) : (
              "사진"
            )}
          </div>
          <div className="flex-1">
            <p className="font-semibold">{item.product_name}</p>
            <p className="text-sm text-gray-500">
              {item.volume_ml}ml · {item.quantity}개
            </p>
          </div>
          <p className="font-semibold">
            {(item.unit_price * item.quantity).toLocaleString()}원
          </p>
        </div>
      ))}
    </section>
  );
}
