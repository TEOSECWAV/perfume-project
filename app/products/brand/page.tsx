import BrandSearchForm from "@/components/products/BrandSearchForm";
import { getProducts } from "@/app/products/action";

export default async function BrandPage() {
    const products = await getProducts();
    return (
        <main>
            <BrandSearchForm products={products} />
        </main>
    );
}
