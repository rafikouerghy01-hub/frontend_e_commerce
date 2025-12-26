export interface IProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  sizes: string[];
  images: string[];
  createdAt: string;
  updatedAt: string;
}
