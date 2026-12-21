import UpdateUser from "@/components/users/EditUserForm";
import styles from "@/app/users/mypage/mypage.module.css";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { pool } from "@/lib/db";
import { updateUser } from "@/app/users/mypage/edit/action";
export default async function Edit() {
  const cookie = await cookies();
  const userEmail = cookie.get("userEmail")?.value;

  if (!userEmail) {
    redirect("/users");
  }

  const result = await pool.query(
    "SELECT email, name, phone, address, address_detail FROM public.users WHERE email = $1 AND status = $2",
    [userEmail, "ACTIVE"],
  );
  return (
    <>
      <h1 className={styles.contentTitle}>정보 수정</h1>
      <UpdateUser user={result.rows[0]} action={updateUser} />
    </>
  );
}
