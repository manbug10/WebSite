
import React from 'react';
import ProductCard from './ProductCard';
import type { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  recommendedProductIds: number[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddToCart, recommendedProductIds }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onAddToCart={onAddToCart}
          isRecommended={recommendedProductIds.includes(product.id)}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
