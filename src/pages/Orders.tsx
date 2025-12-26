import React, { useEffect, useState } from "react";
import { useOrders } from "../context/OrderContext";

const Orders: React.FC = () => {
  const { orders, refreshOrders } = useOrders();

  useEffect(() => {
    refreshOrders();
  }, []);

  if (!orders || orders.length === 0)
    return <p className="text-center mt-6">Aucune commande passée.</p>;

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">Mes Commandes</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="border p-4 rounded">
            <p>
              <strong>Code de réservation:</strong> {order.reservationCode}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`font-bold ${
                  order.status === "PAID"
                    ? "text-green-600"
                    : order.status === "REJECTED"
                    ? "text-red-600"
                    : "text-yellow-600"
                }`}
              >
                {order.status}
              </span>
            </p>
            <p>
              <strong>Total:</strong> {order.totalAmount} DT
            </p>
            <ul className="mt-2">
              {order.products.map((p) => (
                <li key={p.product._id}>
                  {p.product.name} - {p.size} x {p.quantity} ({p.price} DT)
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
