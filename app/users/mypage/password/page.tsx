import styles from "@/app/users/mypage/mypage.module.css";
import EditPasswordForm from "@/components/users/EditPasswordForm";
import { editPassword } from "@/app/users/mypage/password/action";

export default function EditPassword() {
  return (
    <>
      <h1 className={styles.contentTitle}>비밀번호 변경</h1>
      <EditPasswordForm action={editPassword} />
    </>
  );
}
