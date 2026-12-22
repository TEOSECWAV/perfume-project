import styles from "@/app/users/mypage/mypage.module.css";
import DeleteUserModal from "@/components/users/DeleteUserModal";
import { pool } from "@/lib/db";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
export default async function Mypage() {
  const cookie = await cookies();
  const userEmail = cookie.get("userEmail")?.value;
  if (!userEmail) {
    redirect("/users");
  }

  const result = await pool.query(
    "SELECT email, phone, name, address, address_detail FROM public.users WHERE email = $1 AND status = $2",
    [userEmail, "ACTIVE"],
  );
  return (
    <>
      <h1 className={styles.contentTitle}>회원정보</h1>

      <dl className={styles.infoList}>
        <div className={styles.infoRow}>
          <dt className={styles.infoLabel}>이메일</dt>
          <dd className={styles.infoValue}>{result.rows[0].email}</dd>
        </div>
        <div className={styles.infoRow}>
          <dt className={styles.infoLabel}>이름</dt>
          <dd className={styles.infoValue}>{result.rows[0].name}</dd>
        </div>
        <div className={styles.infoRow}>
          <dt className={styles.infoLabel}>연락처</dt>
          <dd className={styles.infoValue}>{result.rows[0].phone}</dd>
        </div>
        <div className={styles.infoRow}>
          <dt className={styles.infoLabel}>주소</dt>
          <dd className={styles.infoValue}>{result.rows[0].address}</dd>
        </div>
        {result.rows[0].address_detail && (
          <div className={styles.infoRow}>
            <dt className={styles.infoLabel}>상세 주소</dt>
            <dd className={styles.infoValue}>{result.rows[0].address_detail}</dd>
          </div>
        )}
      </dl>

      <div className={styles.buttonRow}>
        <Link href={"/users/mypage/edit"} className={styles.button}>
          정보 수정
        </Link>
        <DeleteUserModal />
      </div>
    </>
  );
}
