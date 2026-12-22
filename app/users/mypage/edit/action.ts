"use server";

import { pool } from "@/lib/db";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function updateUser(_prev: string, formData: FormData): Promise<string> {
  const name = String(formData.get("name")).trim();
  const phone = String(formData.get("phone")).trim();
  const address = String(formData.get("address")).trim();
  const addressDetail = String(formData.get("addressDetail")).trim();
  const cookie = await cookies();
  const userEmail = cookie.get("userEmail")?.value;

  if (!name || !phone || !address || !userEmail) return "입력란을 채워주세요";
  if (!/^010[0-9]{8}$/.test(phone)) return "010...으로 연락처를 입력해주세요";
  if (!/^[가-힣a-zA-Z ]{2,20}$/.test(name)) return "이름 전체를 입력해주세요";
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
