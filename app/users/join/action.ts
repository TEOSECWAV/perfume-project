"use server";

import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function joinUser(_prev: string, formData: FormData): Promise<string> {
  const email = String(formData.get("email")).trim();
  const name = String(formData.get("name")).trim();
  const password = String(formData.get("password")).trim();
  const phone = String(formData.get("phone")).trim();
  const passwordConfirm = String(formData.get("passwordConfirm")).trim();
  const address = String(formData.get("address")).trim();
  const addressDetail = String(formData.get("addressDetail")).trim();

  if (!email || !name || !password || !phone || !address) return "입력란을 채워주세요";
  if (password !== passwordConfirm) return "비밀번호가 서로 달라요";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "이메일 예시를 확인해주세요";
  if (!/^[가-힣a-zA-Z ]{2,20}$/.test(name)) return "이름 전체를 입력해주세요";
  if (!/^010[0-9]{8}$/.test(phone)) return "010...으로 연락처를 입력해주세요";
  if (password.length < 8 || !/[a-zA-Z]/.test(password) || !/[0-9]/.test(password))
    return "비밀번호는 영어, 숫자를 섞어 8자 이상이어야 해요";
  const message = await emailConfirm(email);
  if (message !== "사용할 수 있는 아이디예요") return message;
  try {
    await pool.query(
      "INSERT INTO public.users (email, password, name, phone, address, address_detail) VALUES ($1, $2, $3, $4, $5, $6)",
      [email, password, name, phone, address, addressDetail],
    );
  } catch (error) {
    console.log(error);
    return "회원가입 실패";
  }

  revalidatePath("/users/join");
  redirect("/users");
}
export async function emailConfirm(email: string): Promise<string> {
  const email_confirm = email.trim();
  try {
    const result = await pool.query("SELECT email FROM public.users WHERE email = $1", [email_confirm]);
    if ((result.rowCount ?? 0) > 0) return "이미 사용 중인 아이디예요";
    else return "사용할 수 있는 아이디예요";
  } catch (error) {
    console.log(error);
    return "이메일 중복 확인 실패";
  }
}
