import Image from "next/image";
import PurchasePanel from "@/components/info/PurchasePanel";
import SimilarProducts from "@/components/info/SimilarProducts";
import styles from "@/app/products/info/info.module.css";
import type { Product } from "@/app/products/product";

const notes = [
    { title: "탑 노트", description: "처음 뿌렸을 때 나는 향", names: ["베르가못", "레몬"] },
    { title: "미들 노트", description: "조금 지나서 나는 향", names: ["프리지아", "장미"] },
    { title: "베이스 노트", description: "가장 오래 남는 향", names: ["시더우드", "머스크"] },
];

type Props = {
    product: Pick<Product, "name" | "label" | "price" | "volume" | "image">;
};

export default function ProductInfo({ product }: Props) {
    const { price, volume } = product;
    const hasUnitPrice = price !== null && volume !== null && volume > 0;
    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <nav className={styles.breadcrumb}>
                    <a href="/products">향수</a> &gt; <a href="/products/brand">{product.label}</a> &gt; {product.name}
                </nav>
                <div className={styles.overview}>
                    {product.image ? (
                        <Image unoptimized width={420} height={290} className={styles.productImage} src={product.image} alt="" loading="lazy" />
                    ) : (
                        <div className={styles.bottle}>
                            <span className={styles.bottleLabel}>
                                EAU DE PARFUM
                                <b className={styles.brand}>{product.label}</b>
                            </span>
                        </div>
                    )}
                    {hasUnitPrice ? (
                        <PurchasePanel name={product.name} brand={product.label} price={price} volume={volume} />
                    ) : (
                        <section className={styles.details}>
                            <p>{product.label}</p>
                            <h1>{product.name}</h1>
                            <p>{price === null ? "가격 미정" : price.toLocaleString("ko-KR") + "원"}</p>
                            <p>ml당 단가 정보 없음</p>
                        </section>
                    )}
                </div>
            </div>
            <section className={styles.notes}>
                <div className={styles.container}>
                    <h2>향 노트</h2>
                    <div className={styles.noteGrid}>
                        {notes.map(({ title, description, names }) => (
                            <article key={title} className={styles.noteCard}>
                                <h3>{title}</h3>
                                <p>{description}</p>
                                {names.map((name) => (
                                    <span key={name}>{name}</span>
                                ))}
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            <SimilarProducts unitPrice={hasUnitPrice ? price / volume : null} />
        </main>
    );
}
