"use client";

import { useState } from "react";
import styles from "@/app/products/info/info.module.css";

type Props = { name: string; brand: string; price: number; volume: number };
const won = (price: number) => price.toLocaleString("ko-KR") + "원";

export default function PurchasePanel({ name, brand, price, volume }: Props) {
    const [quantity, setQuantity] = useState(1);
    const [liked, setLiked] = useState(false);
    const [message, setMessage] = useState("");

    function changeQuantity(next: number) {
        setQuantity(next);
        setMessage("");
    }

    return (
        <section className={styles.details}>
            <p>{brand}</p>
            <h1>{name}</h1>
            <div className={styles.price}>
                <strong>{won(price)}</strong> {volume}ml
            </div>
            <b>ml당 {won(Math.round(price / volume))}</b>
            <dl className={styles.attributes}>
                <dt>계절</dt>
                <dd>
                    <span>봄</span>
                    <span>가을</span>
                </dd>
                <dt>지속력</dt>
                <dd>보통 (4~6시간)</dd>
                <dt>수량</dt>
                <dd className={styles.stepper}>
                    <button disabled={quantity === 1} onClick={() => changeQuantity(quantity - 1)}>
                        −
                    </button>
                    <output>{quantity}</output>
                    <button onClick={() => changeQuantity(quantity + 1)}>
                        +
                    </button>
                </dd>
            </dl>
            <div className={styles.total}>
                총 금액 <strong>{won(price * quantity)}</strong>
            </div>
            <div className={styles.actions}>
                <button className={styles.cart} onClick={() => setMessage(`장바구니 담기 미리보기 · ${name} ${quantity}개`)}>
                    장바구니 담기
                </button>
                <button className={styles.like} data-selected={liked} onClick={() => setLiked(!liked)}>
                    {liked ? "♥" : "♡"}
                </button>
                <button className={styles.buy} onClick={() => setMessage(`바로 구매 미리보기 · ${name} ${quantity}개 · ${won(price * quantity)}`)}>
                    바로 구매
                </button>
            </div>
            <p className={styles.notice}>
                {message || "미리보기 화면입니다. 선택한 수량과 주문 금액을 확인할 수 있어요. 장바구니 저장과 실제 주문은 진행되지 않아요."}
            </p>
        </section>
    );
}
