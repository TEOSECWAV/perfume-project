"use server";

import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function getEmail() {
  const email = (await cookies()).get("userEmail")?.value;
  if (!email) redirect("/users");
  return email;
}

export async function getCart() {
  const email = await getEmail();
  const result = await pool.query(
    `SELECT c.cart_id, p.product_id, p.product_name, p.brand, p.price,
            p.volume_ml, p.image_url, c.quantity
       FROM users u
       JOIN cart c     ON c.user_id = u.user_id
       JOIN products p ON p.product_id = c.product_id
      WHERE u.email = $1
      ORDER BY c.cart_id`,
    [email],
  );
  return result.rows;
}

export async function changeQuantity(cartId: number, delta: 1 | -1) {
  const email = await getEmail();
  if (delta !== 1 && delta !== -1) return;
  await pool.query(
    `UPDATE cart SET quantity = GREATEST(1, quantity + $1)
      WHERE cart_id = $2
        AND user_id = (SELECT user_id FROM users WHERE email = $3)`,
    [delta, cartId, email],
  );
  revalidatePath("/", "layout");
}

export async function removeItems(cartIds: number[]) {
  const email = await getEmail();
  await pool.query(
    `DELETE FROM cart
      WHERE cart_id = ANY($1::int[])
        AND user_id = (SELECT user_id FROM users WHERE email = $2)`,
    [cartIds, email],
  );
  revalidatePath("/", "layout");
}

export async function clearCart() {
  const email = await getEmail();
  await pool.query(
    `DELETE FROM cart
      WHERE user_id = (SELECT user_id FROM users WHERE email = $1)`,
    [email],
  );
  revalidatePath("/", "layout");
}

export async function addToCart(productId: number) {
  const email = await getEmail();
  await pool.query(
    `INSERT INTO cart (user_id, product_id, quantity)
     SELECT user_id, $1, 1 FROM users WHERE email = $2
     ON CONFLICT (user_id, product_id)
     DO UPDATE SET quantity = cart.quantity + 1`,
    [productId, email],
  );
  revalidatePath("/", "layout");
}

export async function saveRecent(productId: number) {
  const store = await cookies();
  const prev = store.get("recentProducts")?.value.split(",").map(Number) ?? [];
  const next = [productId, ...prev.filter((id) => id !== productId)].slice(
    0,
    4,
  );
  store.set("recentProducts", next.join(","), {
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
}

export async function getRecent() {
  const value = (await cookies()).get("recentProducts")?.value;
  const ids = value?.split(",").map(Number).filter(Number.isInteger) ?? [];
  if (ids.length === 0) return [];
  const result = await pool.query(
    `SELECT product_id, product_name, brand, price, volume_ml, image_url
       FROM products
      WHERE product_id = ANY($1::int[])
      ORDER BY array_position($1::int[], product_id)`,
    [ids],
  );
  return result.rows;
}
