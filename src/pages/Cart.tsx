import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart: React.FC = () => {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const handleRemove = async (itemId: string) => {
    try {
      await removeFromCart(itemId);
    } catch (error) {
      console.error("Erreur lors de la suppression de l'article:", error);
      alert("Impossible de supprimer l'article.");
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
      <h1 className="text-3xl font-bold mb-6">Mon Panier</h1>
      <div className="space-y-4">
        {cart.items.map((item) => (
          <div
            key={item._id}
            className="flex justify-between items-center border p-4 rounded"
          >
            <div>
              <p className="font-semibold">{item.product.name}</p>
              <p>
                Taille: {item.size} | Quantité: {item.quantity}
              </p>
              <p>Prix: {item.product.price} DT</p>
            </div>
            <button
              onClick={() => handleRemove(item._id)}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Supprimer
            </button>
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-between items-center">
        <p className="text-xl font-bold">Total: {total} DT</p>
        <button
          onClick={() => navigate("/checkout")}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Passer à la caisse
        </button>
      </div>
    </div>
  );
};

export default Cart;
