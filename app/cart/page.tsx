import { getCart, getRecent } from "./action";
import CartView from "./CartView";

export default async function CartPage() {
  const [cartItems, recent] = await Promise.all([getCart(), getRecent()]);
  return <CartView items={cartItems} recent={recent} />;
}
