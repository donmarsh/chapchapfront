import React from "react";
import { Product } from "@/types/product";
import ProductSingleItem from "@/components/StoreProducts/ProductSingleItem";

interface SimilarProductsProps {
  products: Product[];
}

const SimilarProducts = ({ products }: SimilarProductsProps) => {
  if (!products.length) return null;
  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-4">Similar Products</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductSingleItem key={product.id} item={product} />
        ))}
      </div>
    </div>
  );
};

export default SimilarProducts;
