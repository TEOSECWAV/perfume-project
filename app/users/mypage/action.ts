"use server";

import { pool } from "@/lib/db";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function deleteUser() {
  const cookie = await cookies();
  const userEmail = cookie.get("userEmail")?.value;

  if (!userEmail) return;

  try {
    await pool.query("UPDATE public.users SET status = $1 WHERE email = $2", ["WITHDRAWN", userEmail]);
  } catch (error) {
    console.log(error);
    return;
  }
  cookie.delete("userEmail");
  redirect("/");
}
