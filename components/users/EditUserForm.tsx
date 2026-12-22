"use client";
import { User } from "@/app/users/lib/types";
import styles from "@/app/users/mypage/mypage.module.css";
import Link from "next/link";
import { useState } from "react";

type UserInfoProps = {
  user: User;
  action: (formData: FormData) => Promise<void>;
};

export default function UpdateUser({ user, action }: UserInfoProps) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [addressDetail, setAddressDetail] = useState(user.address_detail);
  const [isOpen, setIsopen] = useState(false);
  return (
    <form className={styles.form} action={action}>
      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          이메일
        </label>
        <input id="email" type="email" value={user.email} className={styles.input} disabled readOnly />
      </div>

      <div className={styles.field}>
        <label htmlFor="name" className={styles.label}>
          이름
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="phone" className={styles.label}>
          연락처
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="01000000000"
          className={styles.input}
          value={phone}
          maxLength={11}
          onChange={(e) => {
            const result = e.target.value.replace(/[^0-9]/g, "");
            setPhone(result);
          }}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="address" className={styles.label}>
          주소
        </label>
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
          value={addressDetail ?? ""}
          onChange={(e) => setAddressDetail(e.target.value)}
        />
      </div>

      <div className={styles.formButtons}>
        <Link href="/users/mypage" className={styles.cancelButton}>
          취소
        </Link>
        <button
          type="button"
          className={styles.button}
          onClick={() => setIsopen(true)}
          disabled={
            (name === user.name &&
              phone === user.phone &&
              address === user.address &&
              (addressDetail ?? "") === (user.address_detail ?? "")) ||
            phone.length !== 11
          }
        >
          저장
        </button>
      </div>
      {isOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsopen(false)}>
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modalTitle"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className={styles.modalClose} aria-label="닫기" onClick={() => setIsopen(false)}>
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
              <button type="button" className={styles.modalCancel} onClick={() => setIsopen(false)}>
                취소
              </button>
              <button type="submit" className={styles.modalConfirm}>
                수정하기
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
