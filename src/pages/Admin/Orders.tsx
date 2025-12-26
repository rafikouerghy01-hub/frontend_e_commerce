import React, { useEffect, useState } from "react";
import { getAllOrdersAdmin, updateOrderStatus } from "../../api/order.api";
import { IOrder } from "../../types/Order";
import AdminLayout from "../../components/AdminLayout";
import Loading from "../../components/feedback/Loading";

type StatusType = "PENDING" | "PAID" | "REJECTED";

const OrdersAdmin: React.FC = () => {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filter, setFilter] = useState<string>("ALL");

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
      if (newStatus === 'PAID' || newStatus === 'REJECTED') {
        await updateOrderStatus(orderId, newStatus);
        setOrders(
          orders.map((order) =>
            order._id === orderId ? { ...order, status: newStatus } : order
          )
        );
      }
    } catch (error) {
      console.error("Erreur lors de la mise à jour du statut:", error);
      alert("Erreur lors de la mise à jour du statut");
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

  const filteredOrders = filter === "ALL"
    ? orders
    : orders.filter(order => order.status === filter);

  if (loading) {
    return (
      <AdminLayout>
        <Loading message="Chargement des commandes..." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Gestion des commandes</h1>

        <div className="mb-6 flex gap-2">
          {["ALL", "PENDING", "PAID", "REJECTED"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === status
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
              }`}
            >
              {status === "ALL" ? "Toutes" : status === "PENDING" ? "En attente" : status === "PAID" ? "Payées" : "Rejetées"}
              {status !== "ALL" && (
                <span className="ml-2 px-2 py-0.5 text-xs bg-white bg-opacity-30 rounded-full">
                  {orders.filter(o => o.status === status).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">N° Commande</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Produits</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                      Aucune commande trouvée
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">#{order.reservationCode}</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-sm">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {order.products.length} article(s)
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900">
                        {order.totalAmount.toFixed(2)} DT
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleStatusChange(order._id, e.target.value as StatusType)
                          }
                          className={`px-3 py-1 rounded-full text-sm font-medium border-0 focus:outline-none focus:ring-2 ${
                            order.status === "PAID"
                              ? "bg-green-100 text-green-800 focus:ring-green-500"
                              : order.status === "REJECTED"
                              ? "bg-red-100 text-red-800 focus:ring-red-500"
                              : "bg-yellow-100 text-yellow-800 focus:ring-yellow-500"
                          }`}
                        >
                          <option value="PENDING">En attente</option>
                          <option value="PAID">Payée</option>
                          <option value="REJECTED">Rejetée</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-blue-600 hover:text-blue-800 font-medium">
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
      </div>
    </AdminLayout>
  );
};

export default OrdersAdmin;
