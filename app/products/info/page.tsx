import ProductInfo from "./ProductInfo";

const product = { name: "베르가못 가든", label: "Bergamot Garden", price: 48000, volume: 50, image: null };

export default function ProductInfoPage() {
    return <ProductInfo product={product} />;
}
