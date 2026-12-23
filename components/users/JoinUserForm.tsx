"use client";
import styles from "@/app/users/join/join.module.css";
import { useActionState, useState } from "react";
import { emailConfirm } from "@/app/users/join/action";

type UserFormProps = {
  action: (prev: string, formdata: FormData) => Promise<string>;
};

export default function Join({ action }: UserFormProps) {
  const [state, formAction, pending] = useActionState(action, "");
  const [email, setEmail] = useState("");
  const [emailChecked, setEmailChecked] = useState(false);
  const [emailMessage, setEmailMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [passwordConfirmMessage, setPasswordConfirmMessage] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [addressDetail, setAddressDetail] = useState("");
  return (
    <main className={styles.wrapper}>
      <section className={styles.card}>
        <header className={styles.header}>
          <h1 className={styles.title}>회원가입</h1>
          <p className={styles.subtitle}>새 계정을 만들어 보세요</p>
        </header>

        <form action={formAction} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="name" className={styles.label}>
              이름<span className={styles.required}>*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름을 입력하세요"
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>
              이메일<span className={styles.required}>*</span>
            </label>
            <div className={styles.inputRow}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailChecked(false);
                  setEmailMessage("");
                }}
                className={styles.input}
              />
              <button
                type="button"
                className={styles.subButton}
                onClick={async () => {
                  const message = await emailConfirm(email);
                  setEmailMessage(message);
                  setEmailChecked(message === "사용할 수 있는 아이디예요" ? true : false);
                }}
              >
                중복 확인
              </button>
            </div>
            <p className={emailMessage === "사용할 수 있는 아이디예요" ? styles.success : styles.error}>
              {emailMessage}
            </p>
          </div>

          <div className={styles.field}>
            <label htmlFor="password" className={styles.label}>
              비밀번호<span className={styles.required}>*</span>
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="비밀번호를 입력하세요"
              minLength={8}
              pattern="(?=.*[A-Za-z])(?=.*\d).{8,}"
              title="영어, 숫자 포함 8자 이상"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordMessage("");
              }}
              onBlur={(e) => {
                const password = e.target.value;

                password.length < 8 || !/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)
                  ? setPasswordMessage("비밀번호는 영어, 숫자를 섞어 8자 이상이어야 해요")
                  : setPasswordMessage("");
              }}
              className={`${styles.input} ${passwordMessage !== "" ? styles.inputError : ""}`}
            />
            {passwordMessage === "" ? (
              <p className={styles.hint}>영문, 숫자 포함 8자 이상</p>
            ) : (
              <p className={styles.error}>{passwordMessage}</p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="passwordConfirm" className={styles.label}>
              비밀번호 확인<span className={styles.required}>*</span>
            </label>
            <input
              id="passwordConfirm"
              name="passwordConfirm"
              type="password"
              autoComplete="new-password"
              placeholder="비밀번호를 다시 입력하세요"
              onBlur={(e) => {
                const password_confirm = e.target.value;
                password !== password_confirm
                  ? setPasswordConfirmMessage("비밀번호가 서로 달라요")
                  : setPasswordConfirmMessage("");
              }}
              value={passwordConfirm}
              onChange={(e) => {
                setPasswordConfirmMessage("");
                setPasswordConfirm(e.target.value);
              }}
              className={`${styles.input} ${passwordConfirmMessage !== "" ? styles.inputError : ""}`}
            />
            {passwordConfirmMessage !== "" ? (
              <p className={styles.error}>{passwordConfirmMessage}</p>
            ) : (
              <p className={styles.success}>{passwordConfirmMessage}</p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="phone" className={styles.label}>
              휴대폰 번호
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="01000000000"
              maxLength={11}
              value={phone}
              onChange={(e) => {
                const result = e.target.value.replace(/[^0-9]/g, "");
                setPhone(result);
              }}
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="address" className={styles.label}>
              주소
            </label>
            <div className={styles.addressGroup}>
              <input
                id="address"
                name="address"
                type="text"
                autoComplete="address-line1"
                placeholder="주소 (예: 서울시 강남구 테헤란로 000)"
                className={styles.input}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              <input
                id="addressDetail"
                name="addressDetail"
                type="text"
                autoComplete="address-line2"
                placeholder="상세 주소 (예: 000동 000호)"
                className={styles.input}
                value={addressDetail}
                onChange={(e) => setAddressDetail(e.target.value)}
              />
            </div>
          </div>
          <p className={styles.error}>{state}</p>
          <button
            type="submit"
            className={styles.button}
            disabled={
              !emailChecked || !name || !password || !passwordConfirm || phone.length !== 11 || !address ? true : false
            }
          >
            가입하기
          </button>
        </form>

        <p className={styles.footer}>
          이미 계정이 있으신가요?
          <a href={"/users"} className={styles.link}>
            로그인
          </a>
        </p>
      </section>
    </main>
  );
}
