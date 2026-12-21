import { OrderItem } from "@/app/orders/lib/types";
import { pool } from "@/lib/db";
import { cookies } from "next/headers";
import OrderClient from "@/components/orders/OrderClient";

export default async function OrderPage() {
  const items: OrderItem[] = [
    {
      product_id: 1,
      product_name: "잉글리쉬 페어 앤 프리지아 코롱",
      brand: "조 말론 런던",
      quantity: 2,
      unit_price: 245000,
      volume_ml: 100,
    },
    {
      product_id: 2,
      product_name: "미스 디올 오 드 퍼퓸",
      brand: "디올",
      quantity: 1,
      unit_price: 128000,
      volume_ml: 30,
    },
  ];

  const totalPrice = items.reduce(
    (sum, item) => sum + item.unit_price * item.quantity,
    0,
  );
  const cookie = await cookies();
  const email = cookie.get("userEmail")?.value;

  const result = await pool.query(
    "SELECT name, phone, address, address_detail FROM users WHERE email = $1",
    [email],
  );
  const user = result.rows[0];

  return <OrderClient items={items} totalPrice={totalPrice} user={user} />;
}
