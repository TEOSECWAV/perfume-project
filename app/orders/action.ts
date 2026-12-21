"use server";

import { OrderForm, OrderItem } from "@/app/orders/lib/types";
import { pool } from "@/lib/db";
import { cookies } from "next/headers";

export default async function createOrder(form: OrderForm, items: OrderItem[]) {
  const r = await pool.query("SELECT * FROM order_items");
  console.log(r.fields);
  const cookie = await cookies();
  const email = cookie.get("userEmail")?.value;
  const result = await pool.query("SELECT user_id FROM users WHERE email=$1", [
    email,
  ]);
  const user = result.rows[0];
  const orderResult = await pool.query(
    "INSERT INTO orders (user_id, user_name, shipping_address, address_detail, phone ) VALUES ($1,$2,$3,$4,$5) RETURNING order_id ",
    [user.user_id, form.name, form.address, form.address_detail, form.phone],
  );
  const orderId = orderResult.rows[0].order_id;
  for (const item of items) {
    await pool.query(
      "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES ($1,$2,$3,$4)",
      [orderId, item.product_id, item.quantity, item.unit_price],
    );
  }
  return orderId;
}
