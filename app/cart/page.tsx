import { getCart } from "./action";
import CartView from "./CartView";

export default async function CartPage() {
  const cartItems = await getCart();
  return <CartView items={cartItems} />;
}
