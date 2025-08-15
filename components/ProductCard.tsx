
import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isRecommended: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, isRecommended }) => {
  const { name, price, imageUrl } = product;
  const recommendationClasses = isRecommended ? 'ring-4 ring-offset-2 ring-indigo-500' : '';

  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${recommendationClasses}`}>
      <div className="relative">
        <img className="w-full h-56 object-cover" src={imageUrl} alt={name} />
        {isRecommended && (
          <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-bl-lg">
            Recommended
          </div>
        )}
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-semibold text-gray-800 mb-2 truncate">{name}</h3>
        <p className="text-2xl font-bold text-gray-900 mb-4 flex-grow">${price.toFixed(2)}</p>
        <button 
          onClick={() => onAddToCart(product)}
          className="w-full mt-auto bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
