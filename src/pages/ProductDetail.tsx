import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/product.api";
import { IProduct } from "../types/Product";
import { useCart } from "../context/CartContext";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<IProduct | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedSize, setSelectedSize] = useState<string>("");

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const data = await getProductById(id);
        setProduct(data);
        // Pré-sélectionner la première taille si disponible
        if (data.sizes && data.sizes.length > 0) {
          setSelectedSize(data.sizes[0]);
        }
      } catch (error) {
        console.error("Erreur récupération produit:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product && selectedSize) {
      addToCart(product, quantity, selectedSize);
      alert(`${quantity} x ${product.name} (taille ${selectedSize}) ajouté au panier!`);
    } else {
      alert("Veuillez sélectionner une taille.");
    }
  };

  if (loading) return <p className="text-center mt-6">Chargement...</p>;
  if (!product) return <p className="text-center mt-6">Produit introuvable.</p>;

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Colonne Image */}
        <div>
          <img
            src={product.images[0] || "/placeholder.png"}
            alt={product.name}
            className="w-full h-auto object-cover rounded-lg shadow-lg"
          />
          {/* Vous pouvez ajouter une galerie d'images ici si besoin */}
        </div>

        {/* Colonne Détails et Actions */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-3">{product.name}</h1>
          <p className="text-2xl font-semibold text-gray-800 mb-4">{product.price} DT</p>
          <p className="text-gray-600 mb-6">{product.description}</p>

          {/* Sélection de la taille */}
          <div className="mb-4">
            <label htmlFor="size" className="block text-sm font-medium text-gray-700 mb-2">Taille :</label>
            <select
              id="size"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full p-2 border rounded-md"
              disabled={!product.sizes || product.sizes.length === 0}
            >
              {product.sizes && product.sizes.length > 0 ? (
                product.sizes.map((size) => (
                  <option key={size} value={size}>{size}</option>
                ))
              ) : (
                <option>Taille unique</option>
              )}
            </select>
          </div>

          {/* Sélection de la quantité */}
          <div className="mb-6">
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">Quantité :</label>
            <input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full p-2 border rounded-md"
            />
          </div>

          {/* Bouton Ajouter au panier */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-md"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
