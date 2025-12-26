import React, { useEffect, useState } from "react";
import { getAllProducts } from "../api/product.api";
import { IProduct } from "../types/Product";
import ProductCard from "../components/ProductCard";
import Loading from "../components/feedback/Loading";
import EmptyState from "../components/feedback/EmptyState";

const Home: React.FC = () => {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <Loading message="Chargement des produits..." />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Nos Produits</h1>
        <p className="text-gray-600">Découvrez notre collection de vêtements tendance</p>
      </div>

      {products.length === 0 ? (
        <EmptyState
          icon={
            <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          }
          title="Aucun produit disponible"
          message="Il n'y a pas de produits en ce moment. Revenez plus tard pour découvrir nos nouveautés."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
