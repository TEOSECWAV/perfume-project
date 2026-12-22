import styles from "@/app/users/mypage/mypage.module.css";
type Props = {
  onClose: () => void;
};
export default function EditUserModal({ onClose }: Props) {
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className={styles.modalClose} aria-label="닫기" onClick={onClose}>
          ×
        </button>

        <h2 id="modalTitle" className={styles.modalTitle}>
          회원정보를 수정하시겠어요?
        </h2>
        <p className={styles.modalText}>
          입력하신 내용으로 회원정보가 변경돼요.
          <br />
          수정을 마치면 변경된 정보가 바로 반영돼요.
        </p>

        <div className={styles.modalButtons}>
          <button type="button" className={styles.modalCancel} onClick={onClose}>
            취소
          </button>
          <button type="submit" className={styles.modalConfirm}>
            수정하기
          </button>
        </div>
      </div>
    </div>
  );
}
