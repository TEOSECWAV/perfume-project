"use client";
import styles from "@/app/users/login.module.css";
import Link from "next/link";
import { useActionState, useState } from "react";

type UserFormProps = {
  action: (prev: string, formdata: FormData) => Promise<string>;
};

export default function Login({ action }: UserFormProps) {
  const [state, formAction, pending] = useActionState(action, "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <main className={styles.wrapper}>
      <section className={styles.card}>
        <header className={styles.header}>
          <h1 className={styles.title}>로그인</h1>
          <p className={styles.subtitle}>계정에 로그인하세요</p>
        </header>

        <form
          className={styles.form}
          action={(formData) => {
            setPassword("");
            formAction(formData);
          }}
        >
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input}
            />
            <p className={styles.error}>{state}</p>
          </div>

          <button type="submit" className={styles.button} disabled={password === "" || email === "" ? true : false}>
            로그인
          </button>
        </form>

        <p className={styles.footer}>
          아직 회원이 아닌가요?
          <Link href="/users/join" className={styles.link}>
            회원가입
          </Link>
        </p>
      </section>
    </main>
  );
}
