"use server";

import { pool } from "@/lib/db";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function updateUser(formData: FormData): Promise<void> {
  const name = String(formData.get("name")).trim();
  const phone = String(formData.get("phone")).trim();
  const address = String(formData.get("address")).trim();
  const addressDetail = String(formData.get("addressDetail")).trim();
  const cookie = await cookies();
  const userEmail = cookie.get("userEmail")?.value;

  if (!name || !phone || !address || !userEmail) return;
  try {
    await pool.query(
      "UPDATE public.users SET name = $1, phone = $2, address = $3, address_detail = $4, updated_at = now() WHERE email = $5",
      [name, phone, address, addressDetail, userEmail],
    );
  } catch (error) {
    console.log(error);
  }

  redirect("/users/mypage");
}
