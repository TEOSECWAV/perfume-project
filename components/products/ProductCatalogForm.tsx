"use client";

import { useState, type CSSProperties } from "react";
import { families, type Product } from "@/app/products/product";
import ProductCardForm from "@/components/products/ProductCardForm";
import ProductSearchForm from "@/components/products/ProductSearchForm";
import styles from "@/components/products/ProductCatalogForm.module.css";

export default function ProductCatalogForm({ perfumes }: { perfumes: Product[] }) {
    const [term, setTerm] = useState("");
    const [selected, setSelected] = useState<number[]>([]);
    const [liked, setLiked] = useState<string[]>([]);
    const [cart, setCart] = useState<Record<string, number>>({});
    const matches = perfumes.filter((p) => [p.name, p.label, ...p.notes, ...p.familyIds.map((id) => families[id].name)].join(" ").toLowerCase().includes(term.toLowerCase()));
    function card(p: Product) {
        return (
            <ProductCardForm
                key={p.id}
                product={p}
                quantity={cart[p.id] ?? 0}
                liked={liked.includes(p.id)}
                onAdd={() => setCart((prev) => ({ ...prev, [p.id]: (prev[p.id] ?? 0) + 1 }))}
                onLike={() => setLiked((prev) => (prev.includes(p.id) ? prev.filter((id) => id !== p.id) : [...prev, p.id]))}
            />
        );
    }
    return (
        <>
            <ProductSearchForm onSearch={setTerm} />
            <section className={styles.section}>
                <h2 className={styles.heading}>{term ? "향수 검색 결과" : "이런 향수와 비슷해요"}</h2>
                <div className={styles.recommendations}>{(term ? matches : perfumes.slice(0, 3)).map(card)}</div>
                {!matches.length && <p>검색 결과가 없어요. 다른 향수 이름이나 노트를 입력해 보세요.</p>}
            </section>
            <div className={styles.band}>
                <section className={styles.section}>
                    <h2 className={styles.heading}>계절 기획전</h2>
                    <div className={styles.seasons}>
                        {["겨울에 어울리는 향", "봄에 어울리는 향"].map((title, i) => (
                            <a className={styles.seasonLink} href="#catalog" key={title} onClick={() => setSelected(i ? [0, 1, 5] : [2, 3, 4])}>
                                <i className={styles.seasonTitle}>{i ? "Spring" : "Winter"}</i>
                                {title}
                            </a>
                        ))}
                    </div>
                </section>
            </div>
            <section className={styles.section}>
                <h2 className={styles.heading}>노트로 찾기</h2>
                <div className={styles.notes}>
                    {families.map((note, i) => (
                        <button
                            className={styles.note}
                            key={note.name}
                            style={{ "--tint": note.color } as CSSProperties}
                            data-selected={selected.includes(i)}
                            onClick={() => setSelected(selected.length === 1 && selected[0] === i ? [] : [i])}>
                            <i className={styles.noteIcon}>{note.label}</i>
                            {note.name}
                        </button>
                    ))}
                </div>
            </section>
            <section id="catalog" className={styles.section}>
                <h2 className={styles.heading}>
                    향수 둘러보기
                    {selected.length > 0 && (
                        <button className={styles.showAll} onClick={() => setSelected([])}>
                            전체 보기
                        </button>
                    )}
                </h2>
                <div className={styles.catalog}>{(selected.length ? perfumes.filter((p) => p.familyIds.some((id) => selected.includes(id))) : perfumes).map(card)}</div>
            </section>
        </>
    );
}
