"use client";

import { useState } from "react";
import styles from "@/app/products/info/info.module.css";
import Toast from "../products/Toast";

const products = [
    { name: "로즈 페탈", brand: "Rose Petal", notes: ["프리지아", "장미", "머스크"], similarity: 86, price: 880 },
    { name: "소프트 리넨", brand: "Soft Linen", notes: ["프리지아", "머스크"], similarity: 72, price: 780 },
    { name: "시더 포레스트", brand: "Cedar Forest", notes: ["레몬", "시더우드"], similarity: 78, price: 840 },
];
const sorts = ["추천순", "유사도 높은순", "ml당 단가 낮은순"];

export default function SimilarProducts({ unitPrice }: { unitPrice: number | null }) {
    const [sort, setSort] = useState(sorts[0]);
    const [toast, setToast] = useState<{ message: string } | null>(null);
    const ranked = [...products].sort((a, b) => {
        if (sort === sorts[1]) return b.similarity - a.similarity;
        if (sort === sorts[2]) return a.price - b.price;
        return b.notes.length - a.notes.length || a.price - b.price;
    });

    return (
        <section className={styles.recommendations}>
            <div className={styles.container}>
                <h2>이 향수와 비슷한 향수</h2>
                <p>{sort === sorts[0] ? "노트가 많이 겹치고 ml당 단가가 낮은 순서예요" : sort + "으로 정렬했어요"}</p>
                <div className={styles.sorts}>
                    {sorts.map((label) => (
                        <button key={label} data-selected={label === sort} onClick={() => setSort(label)}>
                            {label}
                        </button>
                    ))}
                </div>
                <ol className={styles.list}>
                    {ranked.map((item, index) => (
                        <li key={item.name} className={styles.row}>
                            <strong>{index + 1}위</strong>
                            <div className={styles.thumbnail}>사진</div>
                            <div>
                                <h3>{item.name}</h3>
                                <p>{item.brand}</p>
                                <p>겹치는 노트 {item.notes.join(", ")}</p>
                            </div>
                            <div className={styles.score}>
                                유사도<strong>{item.similarity}%</strong>
                            </div>
                            <div>
                                <b>ml당 {item.price.toLocaleString("ko-KR")}원</b>
                                {unitPrice !== null && unitPrice > 0 && <p>지금 향수보다 {Math.round(100 * (1 - item.price / unitPrice))}% 저렴</p>}
                            </div>
                            <button
                                type="button"
                                className="select-none cursor-pointer"
                                onClick={(evt) => {
                                    evt.preventDefault();
                                    evt.stopPropagation();
                                    setToast({ message: "장바구니에 담았어요 (거짓말)" });
                                }}>
                                장바구니
                            </button>
                        </li>
                    ))}
                </ol>
            </div>
            {toast && <Toast message={toast.message} onClose={() => setToast(null)} />}
        </section>
    );
}
