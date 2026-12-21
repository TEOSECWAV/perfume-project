"use client";
import { deleteUser } from "@/app/users/mypage/action";
import styles from "@/app/users/mypage/mypage.module.css";
import { useState } from "react";
export default function DeleteUserModal() {
  const [isOpen, setIsopen] = useState(false);
  return (
    <>
      <button type="button" className={styles.deleteButton} onClick={() => setIsopen(true)}>
        회원 탈퇴
      </button>
      {/* 탈퇴 모달 */}
      {isOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsopen(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`${styles.modal} ${styles.modalBorder}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="deleteModalTitle"
          >
            <button type="button" className={styles.modalClose} aria-label="닫기" onClick={() => setIsopen(false)}>
              ×
            </button>

            <h2 id="deleteModalTitle" className={styles.modalTitle}>
              정말 탈퇴하시겠어요?
            </h2>
            <p className={styles.modalText}>
              탈퇴하면 회원정보가 삭제되고 자동으로 로그아웃돼요.
              <br />
              삭제된 정보는 되돌릴 수 없어요.
            </p>

            <form className={styles.modalButtons} action={deleteUser}>
              <button type="button" className={styles.modalCancel} onClick={() => setIsopen(false)}>
                취소
              </button>
              <button type="submit" className={styles.modalDelete}>
                탈퇴하기
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
