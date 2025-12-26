import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import Button from "../components/Button";
import EmptyState from "../components/feedback/EmptyState";

const Cart: React.FC = () => {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();
  const [removingItemId, setRemovingItemId] = useState<string | null>(null);

  const handleRemove = async (itemId: string) => {
    try {
      setRemovingItemId(itemId);
      await removeFromCart(itemId);
    } catch (error) {
      console.error("Erreur lors de la suppression de l'article:", error);
      alert("Impossible de supprimer l'article.");
    } finally {
      setRemovingItemId(null);
    }
  };

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <EmptyState
          icon={
            <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
          title="Votre panier est vide"
          message="Ajoutez des produits à votre panier pour commencer vos achats."
          actionLabel="Découvrir les produits"
          onAction={() => navigate("/")}
        />
      </div>
    );
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Mon Panier</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <CartItem
              key={item._id}
              item={item}
              onRemove={handleRemove}
              isRemoving={removingItemId === item._id}
            />
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Résumé de la commande</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Sous-total</span>
                <span>{total.toFixed(2)} DT</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Livraison</span>
                <span>Gratuite</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-lg font-semibold text-gray-900">
                <span>Total</span>
                <span>{total.toFixed(2)} DT</span>
              </div>
            </div>

            <Button onClick={() => navigate("/checkout")} fullWidth variant="success">
              Passer à la caisse
            </Button>

            <Button
              onClick={() => navigate("/")}
              fullWidth
              variant="outline"
              className="mt-3"
            >
              Continuer mes achats
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
