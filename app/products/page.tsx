import ProductCatalogForm from "@/components/products/ProductCatalogForm";
import { getProducts } from "@/app/products/action";
import styles from "@/app/products/products.module.css";

export default async function ProductPageForm() {
    const perfumes = await getProducts();

    return (
        <main className={styles.page}>
            <ProductCatalogForm perfumes={perfumes} />
            <footer className={styles.footer}>팀 소개 · 고객 안내</footer>
        </main>
    );
}
