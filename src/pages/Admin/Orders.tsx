import React, { useEffect, useState } from "react";
import { getAllOrdersAdmin, updateOrderStatus } from "../../api/order.api";
import { IOrder } from "../../types/Order";

type StatusType = "PENDING" | "PAID" | "REJECTED";

const statusOptions: { value: StatusType; label: string }[] = [
  { value: "PENDING", label: "En attente" },
  { value: "PAID", label: "Payée" },
  { value: "REJECTED", label: "Rejetée" },
];

const OrdersAdmin: React.FC = () => {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchOrders = async () => {
    try {
      const data = await getAllOrdersAdmin();
      setOrders(data);
    } catch (error) {
      console.error("Erreur lors de la récupération des commandes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: StatusType) => {
    try {
      // Vérifier que le statut est soit 'PAID' soit 'REJECTED' comme attendu par l'API
      if (newStatus === 'PAID' || newStatus === 'REJECTED') {
        await updateOrderStatus(orderId, newStatus);
        // Mettre à jour l'état local
        setOrders(
          orders.map((order) =>
            order._id === orderId ? { ...order, status: newStatus } : order
          )
        );
      }
    } catch (error) {
      console.error("Erreur lors de la mise à jour du statut:", error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return <div className="text-center py-10">Chargement des commandes...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">Gestion des commandes</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b text-left">N° Commande</th>
              <th className="py-2 px-4 border-b text-left">Date</th>
              <th className="py-2 px-4 border-b text-left">Client</th>
              <th className="py-2 px-4 border-b text-left">Produits</th>
              <th className="py-2 px-4 border-b text-right">Total</th>
              <th className="py-2 px-4 border-b text-left">Statut</th>
              <th className="py-2 px-4 border-b text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-4 text-center text-gray-500">
                  Aucune commande trouvée
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id}>
                  <td className="py-2 px-4 border-b">#{order.reservationCode}</td>
                  <td className="py-2 px-4 border-b">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="py-2 px-4 border-b">
                    {typeof order.user === 'string' ? order.user : 'N/A'}
                  </td>
                  <td className="py-2 px-4 border-b">
                    {order.products.length} article(s)
                  </td>
                  <td className="py-2 px-4 border-b text-right">
                    {order.totalAmount.toFixed(2)} DT
                  </td>
                  <td className="py-2 px-4 border-b">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value as StatusType)
                      }
                      className={`px-2 py-1 rounded text-sm ${
                        order.status === "PAID"
                          ? "bg-green-100 text-green-800"
                          : order.status === "REJECTED"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {statusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2 px-4 border-b">
                    <button className="text-blue-600 hover:text-blue-800 mr-2">
                      Détails
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersAdmin;
