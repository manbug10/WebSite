
import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isRecommended: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, isRecommended }) => {
  const { name, price, imageUrl } = product;
  
  return (
    <div className={`card card--elevated corner-medium ${isRecommended ? 'ring-4 ring-offset-2' : ''}`} style={isRecommended ? { '--tw-ring-color': 'var(--md-sys-color-primary)' } as React.CSSProperties : {}}>
      <div className="relative">
        <img className="card__media" src={imageUrl} alt={name} />
        {isRecommended && (
          <div className="absolute top-0 right-0 corner-small px-3 py-1 text-xs font-medium" style={{ backgroundColor: 'var(--md-sys-color-primary)', color: 'var(--md-sys-color-on-primary)' }}>
            Recommended
          </div>
        )}
      </div>
      <div className="card__content flex flex-col h-full">
        <h3 className="card__headline truncate">{name}</h3>
        <p className="text-2xl font-bold mb-4" style={{ color: 'var(--md-sys-color-on-surface)' }}>${price.toFixed(2)}</p>
        <button 
          onClick={() => onAddToCart(product)}
          className="filled-button w-full mt-auto ripple"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
