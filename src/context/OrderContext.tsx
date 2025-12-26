import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { IOrder } from "../types/Order";
import { getMyOrders, createOrder as createOrderApi } from "../api/order.api";
import { useCart } from "./CartContext"; // Importer pour rafraîchir le panier

interface OrderContextProps {
  orders: IOrder[];
  createOrder: () => Promise<IOrder>;
  refreshOrders: () => Promise<void>;
}

const OrderContext = createContext<OrderContextProps | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const { refreshCart } = useCart(); // Obtenir la fonction pour rafraîchir le panier

  const refreshOrders = async () => {
    try {
      const data = await getMyOrders();
      setOrders(data);
    } catch (error: any) {
      if (error.response && error.response.status !== 401) {
        console.error("Erreur chargement des commandes :", error);
      }
      setOrders([]);
    }
  };

  const createOrder = async (): Promise<IOrder> => {
    try {
      const newOrder = await createOrderApi();
      await refreshOrders(); // Rafraîchir la liste des commandes
      await refreshCart();   // Rafraîchir le panier (qui sera vidé par le backend)
      return newOrder;
    } catch (error) {
      console.error("Erreur lors de la création de la commande:", error);
      throw error;
    }
  };

  useEffect(() => {
    refreshOrders();
  }, []);

  return (
    <OrderContext.Provider value={{ orders, createOrder, refreshOrders }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrders must be used within OrderProvider");
  return context;
};
