import { IProduct } from "./Product";

export interface ICartItem {
  _id: string;
  product: IProduct;
  quantity: number;
  size: string;
}

export interface ICart {
  _id: string;
  user: string;
  items: ICartItem[];
  createdAt: string;
  updatedAt: string;
}
