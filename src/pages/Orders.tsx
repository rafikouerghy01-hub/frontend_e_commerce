import React, { useEffect, useState } from "react";
import { useOrders } from "../context/OrderContext";
import { uploadPaymentProof } from "../api/payment.api";
import Button from "../components/Button";
import EmptyState from "../components/feedback/EmptyState";
import { useNavigate } from "react-router-dom";

const Orders: React.FC = () => {
  const { orders, refreshOrders } = useOrders();
  const navigate = useNavigate();
  const [uploadingOrderId, setUploadingOrderId] = useState<string | null>(null);

  useEffect(() => {
    refreshOrders();
  }, []);

  const handleFileUpload = async (orderId: string, file: File) => {
    try {
      setUploadingOrderId(orderId);
      await uploadPaymentProof(orderId, file);
      alert("Preuve de paiement envoyée avec succès !");
      await refreshOrders();
    } catch (error) {
      console.error("Erreur lors de l'upload:", error);
      alert("Erreur lors de l'envoi de la preuve de paiement");
    } finally {
      setUploadingOrderId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      PENDING: { label: "En attente", className: "bg-yellow-100 text-yellow-800" },
      PAID: { label: "Payée", className: "bg-green-100 text-green-800" },
      REJECTED: { label: "Rejetée", className: "bg-red-100 text-red-800" },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.PENDING;

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${config.className}`}>
        {config.label}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  if (!orders || orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <EmptyState
          icon={
            <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          }
          title="Aucune commande"
          message="Vous n'avez pas encore passé de commande. Découvrez nos produits pour commencer vos achats."
          actionLabel="Découvrir les produits"
          onAction={() => navigate("/")}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Mes Commandes</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order._id} className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-600">Commande N°</p>
                <p className="font-semibold text-gray-900">{order.reservationCode}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-medium text-gray-900">{formatDate(order.createdAt)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Statut</p>
                {getStatusBadge(order.status)}
              </div>
              <div>
                <p className="text-sm text-gray-600">Total</p>
                <p className="font-bold text-gray-900">{order.totalAmount.toFixed(2)} DT</p>
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Articles commandés</h3>
              <div className="space-y-3">
                {order.products.map((p, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <img
                      src={p.product.images?.[0] || "https://i.pinimg.com/1200x/a3/23/ca/a323ca5c98f141de8ecad0b25e47498b.jpg"}
                      alt={p.product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{p.product.name}</p>
                      <p className="text-sm text-gray-600">
                        Taille: {p.size} | Quantité: {p.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-gray-900">{p.price.toFixed(2)} DT</p>
                  </div>
                ))}
              </div>

              {order.status === "PENDING" && (
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Ajouter une preuve de paiement</h4>
                  <p className="text-sm text-blue-800 mb-3">
                    Téléchargez une preuve de paiement pour valider votre commande.
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload(order._id, file);
                    }}
                    disabled={uploadingOrderId === order._id}
                    className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 file:cursor-pointer"
                  />
                  {uploadingOrderId === order._id && (
                    <p className="mt-2 text-sm text-blue-600">Envoi en cours...</p>
                  )}
                </div>
              )}

              {order.status === "REJECTED" && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-800">
                    Votre commande a été rejetée. Veuillez contacter le service client ou soumettre une nouvelle preuve de paiement.
                  </p>
                </div>
              )}

              {order.status === "PAID" && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    Votre commande a été validée et sera bientôt expédiée.
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
