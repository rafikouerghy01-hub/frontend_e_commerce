import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext"; // Importer le contexte des commandes
import { useNavigate } from "react-router-dom";

const Checkout: React.FC = () => {
  const { cart } = useCart();
  const { createOrder } = useOrders(); // Utiliser la fonction du contexte
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    try {
      setLoading(true);
      const newOrder = await createOrder(); // Appelle la fonction centralisée
      alert(`Commande ${newOrder.reservationCode} créée avec succès !`);
      navigate(`/orders`); // Rediriger vers la liste des commandes
    } catch (error) { 
      console.error("Erreur lors de la finalisation de la commande:", error);
      alert("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  if (!cart || cart.items.length === 0)
    return <p className="text-center mt-6">Panier vide.</p>;

  const total = cart.items.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  );

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <p>Total à payer: {total} DT</p>
      <button
        onClick={handleCheckout}
        disabled={loading}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {loading ? "Traitement..." : "Confirmer la commande"}
      </button>
    </div>
  );
};

export default Checkout;
