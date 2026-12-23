import { OrderItem } from "@/app/orders/lib/types";
import { pool } from "@/lib/db";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import OrderClient from "@/components/orders/OrderClient";

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ cartIds?: string }>;
}) {
  const { cartIds: cartIdsParam } = await searchParams;
  const cartIds = (cartIdsParam ?? "")
    .split(",")
    .map(Number)
    .filter((n) => Number.isInteger(n) && n > 0);
  if (cartIds.length === 0) redirect("/cart");

  const cookie = await cookies();
  const email = cookie.get("userEmail")?.value;
  if (!email) redirect("/users");

  const itemsResult = await pool.query(
    `SELECT p.product_id, p.product_name, p.brand, p.volume_ml, p.image_url,
            c.quantity, p.price AS unit_price
       FROM cart c
       JOIN products p ON p.product_id = c.product_id
       JOIN users u ON u.user_id = c.user_id
      WHERE c.cart_id = ANY($1::int[]) AND u.email = $2
      ORDER BY c.cart_id`,
    [cartIds, email],
  );
  const items: OrderItem[] = itemsResult.rows.map((row) => ({
    ...row,
    unit_price: Number(row.unit_price),
    quantity: Number(row.quantity),
  }));
  if (items.length === 0) redirect("/cart");

  const totalPrice = items.reduce(
    (sum, item) => sum + item.unit_price * item.quantity,
    0,
  );

  const result = await pool.query(
    "SELECT name, phone, address, address_detail FROM users WHERE email = $1",
    [email],
  );
  const user = result.rows[0];

  return <OrderClient items={items} totalPrice={totalPrice} user={user} />;
}
