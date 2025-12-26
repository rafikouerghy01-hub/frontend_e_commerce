import { ICart } from "../types/Cart";
import axiosInstance from "./axiosInstance";

export const getCartItems = async (): Promise<ICart> => {
  const res = await axiosInstance.get("/cart");
  return res.data;
};

export const addToCart = async (productId: string, quantity: number, size: string) => {
  const res = await axiosInstance.post("/cart/add", { productId, quantity, size });
  return res.data;
};

export const removeFromCart = async (itemId: string) => {
  const res = await axiosInstance.delete(`/cart/remove/${itemId}`);
  return res.data;
};
