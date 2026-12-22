"use client";
import styles from "@/app/users/mypage/mypage.module.css";
import Link from "next/link";
import { useActionState, useState } from "react";
import EditPasswordModal from "@/components/users/EditPasswordModal";
type EditPasswordProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
};

export default function EditPasswordForm({ action }: EditPasswordProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirm, setNewPasswordConfirm] = useState("");
  const [state, formAction] = useActionState(action, "");
  const [isOpen, setIsopen] = useState(false);
  return (
    <form
      className={styles.form}
      action={(formData) => {
        setIsopen(false);
        formAction(formData);
      }}
    >
      <div className={styles.field}>
        <label htmlFor="currentPassword" className={styles.label}>
          현재 비밀번호
        </label>
        <input
          id="currentPassword"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          placeholder="현재 비밀번호를 입력하세요"
          className={styles.input}
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="newPassword" className={styles.label}>
          새 비밀번호
        </label>
        <input
          id="newPassword"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          placeholder="새 비밀번호를 입력하세요"
          className={styles.input}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <p className={styles.hint}>영어, 숫자를 섞어 8자 이상 입력해 주세요</p>
      </div>

      <div className={styles.field}>
        <label htmlFor="newPasswordConfirm" className={styles.label}>
          새 비밀번호 확인
        </label>
        <input
          id="newPasswordConfirm"
          name="newPasswordConfirm"
          type="password"
          autoComplete="new-password"
          placeholder="새 비밀번호를 한 번 더 입력하세요"
          className={styles.input}
          value={newPasswordConfirm}
          onChange={(e) => setNewPasswordConfirm(e.target.value)}
        />
      </div>

      <p className={styles.error}>{state}</p>

      <div className={`${styles.formButtons} ${styles.formButtonsLeft}`}>
        <button
          type="button"
          className={`${styles.button} ${styles.submitWide}`}
          disabled={!currentPassword || !newPassword || !newPasswordConfirm}
          onClick={() => setIsopen(true)}
        >
          변경하기
        </button>
        <Link href="/users/mypage" className={`${styles.cancelButton} ${styles.cancelNarrow}`}>
          취소
        </Link>
      </div>
      {isOpen && <EditPasswordModal onClose={() => setIsopen(false)} />}
    </form>
  );
}
