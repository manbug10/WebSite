
import React, { useState } from 'react';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Chatbot from './components/Chatbot';
import { PRODUCTS } from './constants';
import type { Product } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<Product[]>([]);
  const [recommendedProductIds, setRecommendedProductIds] = useState<number[]>([]);

  const addToCart = (product: Product) => {
    setCart(prevCart => [...prevCart, product]);
  };

  const handleNewRecommendations = (ids: number[]) => {
    setRecommendedProductIds(ids);
  };
  
  const clearRecommendations = () => {
    setRecommendedProductIds([]);
  };

  return (
    <div className="min-h-screen font-sans text-gray-800">
      <Header cartItemCount={cart.length} />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Our Curated Collection
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Discover products hand-picked for quality and style. Use our AI assistant for personalized recommendations!
          </p>
        </div>
        <ProductGrid 
          products={PRODUCTS} 
          onAddToCart={addToCart} 
          recommendedProductIds={recommendedProductIds} 
        />
      </main>
      <Chatbot 
        onNewRecommendations={handleNewRecommendations}
        onClearRecommendations={clearRecommendations}
      />
    </div>
  );
};

export default App;
