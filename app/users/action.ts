"use server";

import { pool } from "@/lib/db";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function loginUser(_prev: string, formData: FormData): Promise<string> {
  const email = String(formData.get("email")).trim();
  const password = String(formData.get("password")).trim();

  if (!email || !password) return "이메일 또는 비밀번호를 입력해주세요";

  try {
    const result = await pool.query("SELECT email, password FROM public.users WHERE email = $1 AND password = $2", [
      email,
      password,
    ]);
    const withdrawnUser = await pool.query(
      "SELECT email, password FROM public.users WHERE email = $1 AND password = $2 AND status = $3",
      [email, password, "ACTIVE"],
    );
    if ((result.rowCount ?? 0) <= 0) return "이메일 또는 비밀번호가 맞지 않아요";
    else if ((withdrawnUser.rowCount ?? 0) <= 0) return "이미 탈퇴한 회원입니다";
  } catch (error) {
    console.log(error);
    return "로그인 실패";
  }
  const cookie = await cookies();
  cookie.set("userEmail", email, {
    httpOnly: true,
    maxAge: 60 * 60 * 24,
    path: "/",
  });
  redirect("/");
}

export async function logoutUser(): Promise<void> {
  const cookie = await cookies();
  cookie.delete("userEmail");

  redirect("/");
}
