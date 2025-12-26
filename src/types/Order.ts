import { IProduct } from "./Product";

export interface IOrderProduct {
  product: IProduct;
  quantity: number;
  size: string;
  price: number;
}

export interface IOrder {
  _id: string;
  user: string;
  products: IOrderProduct[];
  totalAmount: number;
  status: "PENDING" | "PAID" | "REJECTED";
  reservationCode: string;
  paymentProof?: string;
  createdAt: string;
  updatedAt: string;
}
