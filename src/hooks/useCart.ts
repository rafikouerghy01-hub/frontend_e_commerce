import { useCart } from "../context/CartContext";

export const useCartHook = () => {
  const cartContext = useCart();
  return cartContext;
};
