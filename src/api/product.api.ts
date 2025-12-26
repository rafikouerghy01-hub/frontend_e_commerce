import { IProduct } from "../types/Product";
import axiosInstance from "./axiosInstance";

export const getAllProducts = async (): Promise<IProduct[]> => {
  const res = await axiosInstance.get("/products");
  return res.data;
};

export const getProductById = async (id: string): Promise<IProduct> => {
  const res = await axiosInstance.get(`/products/${id}`);
  return res.data;
};

export const createProduct = async (productData: FormData) => {
  const res = await axiosInstance.post("/products", productData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const updateProduct = async (id: string, productData: FormData) => {
  const res = await axiosInstance.put(`/products/${id}`, productData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const deleteProduct = async (id: string) => {
  const res = await axiosInstance.delete(`/products/${id}`);
  return res.data;
};
