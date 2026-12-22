import Image from "next/image";
import type { CSSProperties } from "react";
import { families, type Product } from "@/app/products/product";
import s from "@/app/products/products.module.css";
const won = (value: number) => value.toLocaleString("ko-KR");

type Props = { product: Product; quantity: number; liked: boolean; onAdd: () => void; onLike: () => void };

export default function ProductCardForm({ product: p, quantity, liked, onAdd, onLike }: Props) {
    const color = families[p.familyIds[0]]?.color ?? "#beb6aa";
    return (
        <article style={{ "--tint": color } as CSSProperties}>
            <div className={s.photo} aria-hidden="true">
                {p.image ? <Image unoptimized width={420} height={290} className={s.productImage} src={p.image} alt="" loading="lazy" /> : (
                    <div className={s.bottle}><span>EAU DE PARFUM<b>{p.label}</b></span></div>
                )}
            </div>
            <small>{p.notes.slice(0, 3).join(" · ")}</small>
            <h3>{p.name}</h3>
            <p>{p.price === null ? "가격 미정" : won(p.price) + "원"}{p.volume !== null && ` · ${p.volume}ml`}</p>
            {p.price !== null && p.volume !== null && p.volume > 0 && <p>ml당 {won(Math.round(p.price / p.volume))}원</p>}
            <div className={s.actions}>
                <button disabled={p.soldOut} onClick={onAdd}>{p.soldOut ? "품절" : quantity ? `담김 · ${quantity}` : "장바구니"}</button>
                <button aria-label={p.name + " 찜"} aria-pressed={liked} onClick={onLike}>{liked ? "♥" : "♡"}</button>
            </div>
        </article>
    );
}

