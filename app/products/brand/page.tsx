import BrandSearchForm from "@/components/products/BrandSearchForm";
import { getProducts } from "@/app/products/action";
import productStyles from "@/app/products/brand/brand.module.css";

export default async function BrandPage() {
    const products = await getProducts();
    return (
        <main className={productStyles.page}>
            <BrandSearchForm products={products} />
        </main>
    );
}
