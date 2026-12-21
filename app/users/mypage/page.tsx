import styles from "@/app/users/mypage/mypage.module.css";
import { pool } from "@/lib/db";
import { cookies } from "next/headers";
export default async function Mypage() {
  const cookie = await cookies();
  const userEmail = cookie.get("userEmail")?.value;
  const result = await pool.query("SELECT email, phone, name, address, birth_date FROM public.users WHERE email = $1", [
    userEmail,
  ]);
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
      </dl>

      <div className={styles.buttonRow}>
        <button type="button" className={styles.button}>
          정보 수정
        </button>
      </div>
    </>
  );
}
