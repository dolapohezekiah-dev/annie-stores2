
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      onClick={() => onClick(product)}
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer relative flex flex-col h-full border border-gray-100"
    >
      <div className="relative aspect-square">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {product.discount > 0 && (
          <div className="absolute top-2 left-2 bg-orange-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
            -{product.discount}%
          </div>
        )}
        {product.isFlashSale && (
          <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="animate-pulse">⚡</span> Flash Sale
          </div>
        )}
      </div>
      
      <div className="p-2.5 flex flex-col flex-grow">
        <h3 className="text-sm text-gray-800 line-clamp-2 leading-tight mb-1 font-medium">
          {product.name}
        </h3>
        
        <div className="flex items-baseline gap-1.5 mt-auto">
          <span className="text-lg font-bold text-orange-600">${product.price}</span>
          <span className="text-[11px] text-gray-400 line-through">${product.originalPrice}</span>
        </div>
        
        <div className="flex items-center gap-1 mt-1">
          <div className="flex text-yellow-400 text-[10px]">
            {"★".repeat(Math.floor(product.rating))}
            {product.rating % 1 !== 0 && "☆"}
          </div>
          <span className="text-[10px] text-gray-500">({product.reviews})</span>
        </div>
        
        <div className="mt-1 flex items-center justify-between">
          <span className="text-[10px] bg-orange-50 text-orange-700 px-1.5 py-0.5 rounded">
            {product.soldCount} sold
          </span>
          <button className="bg-orange-600 text-white p-1 rounded-full hover:bg-orange-700 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
