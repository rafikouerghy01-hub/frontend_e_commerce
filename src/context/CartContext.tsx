import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { ICart } from "../types/Cart";
import { IProduct } from "../types/Product";
import { getCartItems, addToCart as addToCartApi, removeFromCart as removeFromCartApi } from "../api/cart.api";

interface CartContextProps {
  cart: ICart | null;
  addToCart: (product: IProduct, quantity: number, size: string) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  updateCart: (cart: ICart) => void;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextProps | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<ICart | null>(null);

  const updateCart = (updatedCart: ICart) => {
    setCart(updatedCart);
  };

  const refreshCart = async () => {
    try {
      const data = await getCartItems();
      setCart(data);
    } catch (error: any) {
      // Ne pas afficher d'erreur si l'utilisateur n'est pas connecté (le panier est vide)
      if (error.response && error.response.status !== 401) {
        console.error("Erreur chargement du panier :", error);
      }
      setCart(null); // S'assurer que le panier est vide en cas d'erreur
    }
  };

  const addToCart = async (product: IProduct, quantity: number, size: string) => {
    try {
      const updatedCart = await addToCartApi(product._id, quantity, size);
      setCart(updatedCart);
    } catch (error: any) {
      console.error("Erreur ajout au panier:", error);
      throw error;
    }
  };

  const removeFromCart = async (itemId: string) => {
    try {
      const updatedCart = await removeFromCartApi(itemId);
      setCart(updatedCart);
    } catch (error: any) {
      console.error("Erreur suppression de l'article:", error);
      throw error;
    }
  };

  useEffect(() => {
    refreshCart();
  }, []);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateCart, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
