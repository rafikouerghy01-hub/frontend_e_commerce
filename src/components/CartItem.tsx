import React from "react";
import { ICartItem } from "../types/Cart";
import Button from "./Button";

interface CartItemProps {
  item: ICartItem;
  onRemove: (itemId: string) => void;
  isRemoving?: boolean;
}

const CartItem: React.FC<CartItemProps> = ({ item, onRemove, isRemoving = false }) => {
  return (
    <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <img
        src={item.product.images[0] || "https://i.pinimg.com/1200x/a3/23/ca/a323ca5c98f141de8ecad0b25e47498b.jpg"}
        alt={item.product.name}
        className="w-20 h-20 object-cover rounded-md"
      />

      <div className="flex-1">
        <h3 className="font-semibold text-gray-900">{item.product.name}</h3>
        <p className="text-sm text-gray-600">Taille: {item.size}</p>
        <p className="text-sm text-gray-600">Quantité: {item.quantity}</p>
        <p className="font-semibold text-blue-600 mt-1">
          {(item.product.price * item.quantity).toFixed(2)} DT
        </p>
      </div>

      <Button
        variant="danger"
        size="sm"
        onClick={() => onRemove(item._id)}
        isLoading={isRemoving}
      >
        Supprimer
      </Button>
    </div>
  );
};

export default CartItem;
