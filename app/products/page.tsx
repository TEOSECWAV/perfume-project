import ProductCatalogForm from "@/components/products/ProductCatalogForm";
import { getProducts } from "@/app/products/action";
import styles from "./products.module.css";

export default async function ProductPageForm() {
    const perfumes = await getProducts();

    return (
        <main className={styles.page}>
            <ProductCatalogForm perfumes={perfumes} />
        </main>
    );
}
