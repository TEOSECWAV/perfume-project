"use client";
import { User } from "@/app/users/lib/types";
import styles from "@/app/users/mypage/mypage.module.css";
import Link from "next/link";
import { useActionState, useState } from "react";
import EditUserModal from "./EditUserModal";

type UserInfoProps = {
  user: User;
  action: (prev: string, formData: FormData) => Promise<string>;
};

export default function UpdateUser({ user, action }: UserInfoProps) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [addressDetail, setAddressDetail] = useState(user.address_detail);
  const [isOpen, setIsopen] = useState(false);
  const [state, formAction] = useActionState(action, "");
  return (
    <form
      className={styles.form}
      action={(formData) => {
        setIsopen(false);
        formAction(formData);
      }}
    >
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
      <p className={styles.error}>{state}</p>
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
      {isOpen && <EditUserModal onClose={() => setIsopen(false)} />}
    </form>
  );
}
