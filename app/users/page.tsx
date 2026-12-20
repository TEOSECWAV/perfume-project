import styles from "@/app/users/join/join.module.css";
import Link from "next/link";
export default function Login() {
  return (
    <main className={styles.wrapper}>
      <section className={styles.card}>
        <header className={styles.header}>
          <h1 className={styles.title}>로그인</h1>
          <p className={styles.subtitle}>계정에 로그인하세요</p>
        </header>

        <form className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>
              이메일
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="example@email.com"
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password" className={styles.label}>
              비밀번호
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="비밀번호를 입력하세요"
              className={styles.input}
            />
            {/* 에러 메시지 필요 시: <p className={styles.error}>...</p> */}
          </div>

          <div className={styles.options}>
            <label className={styles.checkbox}>
              <input type="checkbox" name="remember" />
              로그인 상태 유지
            </label>
            {/* <a href="#" className={styles.link}>
              비밀번호 찾기
            </a> */}
          </div>

          <button type="submit" className={styles.button}>
            로그인
          </button>
        </form>

        <p className={styles.footer}>
          계정이 없으신가요?
          <Link href="/users/join" className={styles.link}>
            회원가입
          </Link>
        </p>
      </section>
    </main>
  );
}
