"use server";
import { pool } from "@/lib/db";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function editPassword(_prev: string, formData: FormData): Promise<string> {
  const currentPassword = String(formData.get("currentPassword"));
  const newPassword = String(formData.get("newPassword"));
  const newPasswordConfirm = String(formData.get("newPasswordConfirm"));
  const cookie = await cookies();
  const userEmail = cookie.get("userEmail")?.value;
  if (!userEmail) redirect("/users");

  const password = await pool.query("SELECT password FROM public.users WHERE email = $1", [userEmail]);

  if (password.rows[0].password !== currentPassword) return "현재 비밀번호가 맞지 않아요";
  if (newPassword === currentPassword) return "지금과 다른 비밀번호를 입력해 주세요";
  if (newPassword !== newPasswordConfirm) return "비밀번호가 같지 않아요";
  if (newPassword.length < 8 || !/[a-zA-Z]/.test(newPassword) || !/[0-9]/.test(newPassword))
    return "비밀번호는 영어, 숫자를 섞어 8자 이상이어야 해요";
  try {
    await pool.query("UPDATE public.users SET password = $1 WHERE email = $2", [newPassword, userEmail]);
  } catch (error) {
    console.log(error);
    return "비밀번호 변경 실패";
  }
  cookie.delete("userEmail");
  redirect("/users");
}
