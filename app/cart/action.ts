"use server";

import { pool } from "@/lib/db";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function getCart() {
  const cookie = await cookies();
  const emailCookie = cookie.get("userEmail");
  const email = emailCookie?.value;
  if (!email) redirect("/users");
  const result = await pool.query(
    `SELECT c.cart_id, p.product_name, p.brand, p.price,
       p.volume_ml, p.image_url, c.quantity
FROM users u
JOIN cart c     ON c.user_id = u.user_id
JOIN products p ON p.product_id = c.product_id
WHERE u.email = $1;`,
    [email],
  );
  return result.rows;
}
