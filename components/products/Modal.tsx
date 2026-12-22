"use client";
import ProductInfo from "@/app/products/info/ProductInfo";
import type { RefObject } from "react";
import styles from "./Modal.module.css";
import { Product } from "@/app/products/product";

type Props = {
    dialogRef: RefObject<HTMLDialogElement | null>;
    product: Product;
};

export default function Modal({ dialogRef, product }: Props) {
    return (
        <dialog ref={dialogRef} className={styles.dialog}>
            <div className={styles.header}>
                <button type="button" className={styles.closeButton} onClick={() => dialogRef.current?.close()}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                    닫기
                </button>
            </div>
            <ProductInfo product={product} />
        </dialog>
    );
}
