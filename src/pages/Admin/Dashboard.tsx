import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllOrdersAdmin } from "../../api/order.api";
import { getAllProducts } from "../../api/product.api";
import { IOrder } from "../../types/Order";
import { IProduct } from "../../types/Product";

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0,
  });
  const [recentOrders, setRecentOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [orders, products] = await Promise.all([
          getAllOrdersAdmin(),
          getAllProducts(),
        ]);

        const pendingOrders = orders.filter(
          (order) => order.status === "PENDING"
        ).length;

        const totalRevenue = orders
          .filter((order) => order.status === "PAID")
          .reduce((sum, order) => sum + order.totalAmount, 0);

        setStats({
          totalProducts: products.length,
          totalOrders: orders.length,
          pendingOrders,
          totalRevenue,
        });

        // Afficher les 5 commandes les plus récentes
        setRecentOrders(
          orders
            .sort(
              (a, b) =>
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            )
            .slice(0, 5)
        );
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Chargement des données...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">Tableau de Bord Administrateur</h1>
      
      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Produits</h3>
          <p className="text-2xl font-bold">{stats.totalProducts}</p>
          <Link
            to="/admin/products"
            className="text-blue-600 hover:underline text-sm mt-2 inline-block"
          >
            Voir les produits →
          </Link>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Commandes totales</h3>
          <p className="text-2xl font-bold">{stats.totalOrders}</p>
          <Link
            to="/admin/orders"
            className="text-blue-600 hover:underline text-sm mt-2 inline-block"
          >
            Voir les commandes →
          </Link>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Commandes en attente</h3>
          <p className="text-2xl font-bold">{stats.pendingOrders}</p>
          <Link
            to="/admin/orders?status=PENDING"
            className="text-blue-600 hover:underline text-sm mt-2 inline-block"
          >
            Voir en attente →
          </Link>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Revenu total</h3>
          <p className="text-2xl font-bold">{stats.totalRevenue.toFixed(2)} DT</p>
          <span className="text-sm text-gray-500">Commandes payées uniquement</span>
        </div>
      </div>

      {/* Dernières commandes */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Dernières commandes</h2>
          <Link
            to="/admin/orders"
            className="text-blue-600 hover:underline text-sm"
          >
            Voir tout →
          </Link>
        </div>
        
        {recentOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="text-left border-b">
                  <th className="pb-2">N° Commande</th>
                  <th className="pb-2">Date</th>
                  <th className="pb-2">Montant</th>
                  <th className="pb-2">Statut</th>
                  <th className="pb-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order._id} className="border-b hover:bg-gray-50">
                    <td className="py-3">#{order.reservationCode}</td>
                    <td className="py-3">{formatDate(order.createdAt)}</td>
                    <td className="py-3">{order.totalAmount.toFixed(2)} DT</td>
                    <td className="py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          order.status === "PAID"
                            ? "bg-green-100 text-green-800"
                            : order.status === "REJECTED"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {order.status === "PAID"
                          ? "Payée"
                          : order.status === "REJECTED"
                          ? "Rejetée"
                          : "En attente"}
                      </span>
                    </td>
                    <td className="py-3">
                      <Link
                        to={`/admin/orders/${order._id}`}
                        className="text-blue-600 hover:underline"
                      >
                        Détails
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">Aucune commande récente</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
