import Link from "next/link";
import styles from "./mypage.module.css";

export default function MypageLayout({ children }: LayoutProps<"/users/mypage">) {
  return (
    <main className={styles.wrapper}>
      <div className={styles.container}>
        {/* 왼쪽 메뉴 */}
        <aside className={styles.sidebar}>
          <h2 className={styles.sidebarTitle}>마이페이지</h2>
          <nav className={styles.menu}>
            <Link href="/users/mypage" className={`${styles.menuLink} ${styles.menuLinkActive}`}>
              회원정보
            </Link>
            <Link href="/users/mypage/orders" className={styles.menuLink}>
              주문 내역
            </Link>
            <Link href="/users/mypage/password" className={styles.menuLink}>
              비밀번호 변경
            </Link>
            <Link href="/users/mypage/wishlist" className={styles.menuLink}>
              찜목록
            </Link>
          </nav>
        </aside>

        {/* 오른쪽 내용 (각 메뉴의 page.tsx가 여기에 들어가요) */}
        <section className={styles.content}>{children}</section>
      </div>
    </main>
  );
}
