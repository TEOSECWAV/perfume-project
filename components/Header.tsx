import { logoutUser } from "@/app/users/action";
import { cookies } from "next/headers";
import styles from "./Header.module.css";
import Image from "next/image";
import { pool } from "@/lib/db";
async function Header() {
  const cookie = await cookies();
  const email = cookie.get("userEmail")?.value;
  let cartCount = 0;
  if (email) {
    const result = await pool.query(
      `SELECT COUNT(*)::int AS count
      FROM cart c
      JOIN users u ON u.user_id = c.user_id
      WHERE u.email = $1`,
      [email],
    );
    cartCount = result.rows[0].count;
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* 왼쪽 로고 */}
        <a href="/" className={styles.logo} aria-label="홈으로 이동">
          <Image
            src="/logo.png"
            alt="로고"
            width={147}
            height={128}
            className={styles.logoImage}
            loading="eager"
          />
        </a>

        {/* 오른쪽 메뉴 */}
        <nav className={styles.nav}>
          <a href="/products/brand" className={styles.link}>
            검색
          </a>
          {!cookie.get("userEmail") ? (
            <a href="/users" className={styles.link}>
              로그인
            </a>
          ) : (
            <>
              <a href="/users/mypage" className={styles.link}>
                내 정보
              </a>
              <form action={logoutUser} className={styles.logoutForm}>
                <button type="submit" className={styles.logoutButton}>
                  로그아웃
                </button>
              </form>
            </>
          )}
          <a href="/cart" className={styles.link}>
            장바구니{cartCount > 0 && `(${cartCount})`}
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
