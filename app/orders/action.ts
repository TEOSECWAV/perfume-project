"use server";

import { OrderForm, OrderItem } from "@/app/orders/lib/types";
import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export default async function createOrder(form: OrderForm, items: OrderItem[]) {
  const cookie = await cookies();
  const email = cookie.get("userEmail")?.value;
  const userResult = await pool.query(
    "SELECT user_id FROM users WHERE email=$1",
    [email],
  );
  const user = userResult.rows[0];
  if (!user) throw new Error("로그인이 필요해요.");
  if (items.length === 0) throw new Error("주문할 상품이 없어요.");

  // 1. 가격은 DB에서 다시 읽기
  const productIds = items.map((item) => item.product_id);
  const priceResult = await pool.query(
    "SELECT product_id, price FROM products WHERE product_id = ANY($1::int[])",
    [productIds],
  );
  const priceMap: Record<number, number> = {};
  for (const row of priceResult.rows) {
    priceMap[Number(row.product_id)] = Number(row.price);
  }

  // 2. 한 묶음으로 저장하기
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const orderResult = await client.query(
      `INSERT INTO orders (user_id, user_name, shipping_address, address_detail, phone)
       VALUES ($1,$2,$3,$4,$5) RETURNING order_id`,
      [user.user_id, form.name, form.address, form.address_detail, form.phone],
    );
    const orderId = orderResult.rows[0].order_id;

    for (const item of items) {
      const price = priceMap[item.product_id];
      if (price === undefined) throw new Error("없는 상품이 있어요.");
      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) {
        throw new Error("수량이 올바르지 않아요.");
      }
      await client.query(
        `INSERT INTO order_items (order_id, product_id, quantity, unit_price)
         VALUES ($1,$2,$3,$4)`,
        [orderId, item.product_id, quantity, price],
      );
    }

    // 3. 주문한 상품은 장바구니에서 비우기
    await client.query(
      `DELETE FROM cart
        WHERE user_id = $1 AND product_id = ANY($2::int[])`,
      [user.user_id, productIds],
    );

    await client.query("COMMIT");
    revalidatePath("/", "layout");
    return orderId;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
