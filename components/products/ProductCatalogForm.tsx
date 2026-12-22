"use client";

import { useState, type CSSProperties } from "react";
import { families, type Product } from "@/app/products/product";
import ProductCardForm from "@/components/products/ProductCardForm";
import ProductSearchForm from "@/components/products/ProductSearchForm";
import s from "@/app/products/products.module.css";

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
            <section className={s.section}>
                <h2>{term ? "향수 검색 결과" : "이런 향수와 비슷해요"}</h2>
                <div className={s.trio}>{(term ? matches : perfumes.slice(0, 3)).map(card)}</div>
                {!matches.length && <p>검색 결과가 없어요. 다른 향수 이름이나 노트를 입력해 보세요.</p>}
            </section>
            <div className={s.band}>
                <section className={s.section}>
                    <h2>계절 기획전</h2>
                    <div className={s.seasons}>
                        {["겨울에 어울리는 향", "봄에 어울리는 향"].map((title, i) => (
                            <a href="#catalog" key={title} onClick={() => setSelected(i ? [0, 1, 5] : [2, 3, 4])}>
                                <i>{i ? "Spring" : "Winter"}</i>
                                {title} ↗
                            </a>
                        ))}
                    </div>
                </section>
            </div>
            <section className={s.section}>
                <h2>노트로 찾기</h2>
                <div className={s.notes}>
                    {families.map((note, i) => (
                        <button
                            key={note.name}
                            style={{ "--tint": note.color } as CSSProperties}
                            aria-pressed={selected.includes(i)}
                            onClick={() => setSelected(selected.length === 1 && selected[0] === i ? [] : [i])}>
                            <i>{note.label}</i>
                            {note.name}
                        </button>
                    ))}
                </div>
            </section>
            <section id="catalog" className={s.section}>
                <h2>향수 둘러보기 {selected.length > 0 && <button onClick={() => setSelected([])}>전체 보기</button>}</h2>
                <div className={s.grid}>{(selected.length ? perfumes.filter((p) => p.familyIds.some((id) => selected.includes(id))) : perfumes).map(card)}</div>
            </section>
        </>
    );
}
