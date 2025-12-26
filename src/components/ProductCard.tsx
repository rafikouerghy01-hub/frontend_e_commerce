import React, { useState } from "react";
import { IProduct } from "../types/Product";
import { addToCart } from "../api/cart.api";
import { useCart } from "../context/CartContext";

interface ProductCardProps {
  product: IProduct;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { updateCart } = useCart(); // hook pour mettre à jour le contexte Cart
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || "");
  const [loading, setLoading] = useState<boolean>(false);

  const handleAddToCart = async () => {
    if (!selectedSize) return alert("Veuillez choisir une taille");
    try {
      setLoading(true);
      const updatedCart = await addToCart(product._id, quantity, selectedSize);
      updateCart(updatedCart); // mise à jour du contexte
      alert("Produit ajouté au panier !");
    } catch (error) {
      console.error("Erreur ajout panier :", error);
      alert("Erreur lors de l'ajout au panier");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border rounded-lg shadow-md p-4 flex flex-col">
      <img
        src={product.images[0] || "https://i.pinimg.com/1200x/a3/23/ca/a323ca5c98f141de8ecad0b25e47498b.jpg"}
        alt={product.name}
        className="h-48 w-full object-cover rounded-md mb-4"
      />
      <h2 className="font-bold text-lg">{product.name}</h2>
      <p className="text-gray-600 mb-2">{product.category}</p>
      <p className="text-gray-800 font-semibold mb-2">{product.price} DT</p>

      <div className="mb-2">
        <label className="block mb-1 text-sm font-medium">Taille:</label>
        <select
          value={selectedSize}
          onChange={(e) => setSelectedSize(e.target.value)}
          className="border rounded px-2 py-1 w-full"
        >
          {product.sizes.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-2">
        <label className="block mb-1 text-sm font-medium">Quantité:</label>
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
          className="border rounded px-2 py-1 w-full"
        />
      </div>

      <button
        onClick={handleAddToCart}
        disabled={loading}
        className="mt-auto bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
      >
        {loading ? "Ajout..." : "Ajouter au panier"}
      </button>
    </div>
  );
};

export default ProductCard;
