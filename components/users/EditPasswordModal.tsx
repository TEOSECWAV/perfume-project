import styles from "@/app/users/mypage/mypage.module.css";

type Props = {
  onClose: () => void;
};

export default function EditPasswordModal({ onClose }: Props) {
  return (
    <>
      <div className={styles.modalOverlay} onClick={onClose}>
        <div
          className={styles.modal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="passwordModalTitle"
          onClick={(e) => e.stopPropagation()}
        >
          <button type="button" className={styles.modalClose} aria-label="닫기" onClick={onClose}>
            ×
          </button>

          <h2 id="passwordModalTitle" className={styles.modalTitle}>
            비밀번호를 변경할까요?
          </h2>
          <p className={styles.modalText}>
            변경하면 지금 기기에서 로그아웃되고,
            <br />새 비밀번호로 다시 로그인해야 해요.
          </p>

          <div className={styles.modalButtons}>
            <button type="button" className={`${styles.modalCancel} ${styles.buttonBorderDark}`} onClick={onClose}>
              취소
            </button>
            <button type="submit" className={`${styles.modalConfirm} ${styles.buttonBorderDark}`}>
              변경하기
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
