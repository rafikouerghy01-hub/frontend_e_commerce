import { IOrder } from "../types/Order";
import axiosInstance from "./axiosInstance";

export const createOrder = async (): Promise<IOrder> => {
  const res = await axiosInstance.post("/orders");
  return res.data;
};

export const getMyOrders = async (): Promise<IOrder[]> => {
  const res = await axiosInstance.get("/orders/my-orders");
  return res.data;
};

export const updateOrderStatus = async (orderId: string, status: "PAID" | "REJECTED") => {
  const res = await axiosInstance.put(`/orders/admin/${orderId}/status`, { status });
  return res.data;
};

export const getAllOrdersAdmin = async (): Promise<IOrder[]> => {
  const res = await axiosInstance.get("/orders/admin");
  return res.data;
};
