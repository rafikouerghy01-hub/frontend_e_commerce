import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../api/product.api";
import { IProduct } from "../types/Product";
import { useCart } from "../context/CartContext";
import Button from "../components/Button";
import Loading from "../components/feedback/Loading";
import ErrorMessage from "../components/feedback/ErrorMessage";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [product, setProduct] = useState<IProduct | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const data = await getProductById(id);
        setProduct(data);
        if (data.sizes && data.sizes.length > 0) {
          setSelectedSize(data.sizes[0]);
        }
      } catch (err) {
        console.error("Erreur récupération produit:", err);
        setError("Impossible de charger le produit");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (product && selectedSize) {
      try {
        setAddingToCart(true);
        await addToCart(product, quantity, selectedSize);
        navigate("/cart");
      } catch (err) {
        alert("Erreur lors de l'ajout au panier");
      } finally {
        setAddingToCart(false);
      }
    } else {
      alert("Veuillez sélectionner une taille.");
    }
  };

  if (loading) return <Loading message="Chargement du produit..." />;

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ErrorMessage message={error} onRetry={() => window.location.reload()} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ErrorMessage
          title="Produit introuvable"
          message="Le produit que vous recherchez n'existe pas."
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate("/")}
        className="text-blue-600 hover:text-blue-700 mb-6 flex items-center"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Retour aux produits
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <img
            src={product.images[0] || "https://i.pinimg.com/1200x/a3/23/ca/a323ca5c98f141de8ecad0b25e47498b.jpg"}
            alt={product.name}
            className="w-full h-auto object-cover rounded-lg shadow-lg"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">{product.name}</h1>

          <div className="mb-4">
            <span className="text-3xl font-bold text-blue-600">{product.price} DT</span>
          </div>

          <div className="mb-6 pb-6 border-b">
            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
              {product.category}
            </span>
            <span className="ml-3 text-gray-600">
              {product.stock > 0 ? `${product.stock} en stock` : "Rupture de stock"}
            </span>
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>

          <div className="mb-6">
            <label htmlFor="size" className="block text-sm font-semibold text-gray-900 mb-2">
              Taille
            </label>
            <div className="flex gap-2">
              {product.sizes && product.sizes.length > 0 ? (
                product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border-2 rounded-lg font-medium transition-all ${
                      selectedSize === size
                        ? "border-blue-600 bg-blue-50 text-blue-600"
                        : "border-gray-300 text-gray-700 hover:border-gray-400"
                    }`}
                  >
                    {size}
                  </button>
                ))
              ) : (
                <span className="text-gray-500">Taille unique</span>
              )}
            </div>
          </div>

          <div className="mb-8">
            <label htmlFor="quantity" className="block text-sm font-semibold text-gray-900 mb-2">
              Quantité
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border-2 border-gray-300 rounded-lg hover:border-gray-400 flex items-center justify-center"
              >
                -
              </button>
              <input
                id="quantity"
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-20 text-center p-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="w-10 h-10 border-2 border-gray-300 rounded-lg hover:border-gray-400 flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          <Button
            onClick={handleAddToCart}
            isLoading={addingToCart}
            fullWidth
            size="lg"
            disabled={product.stock === 0}
          >
            {product.stock > 0 ? "Ajouter au panier" : "Rupture de stock"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
