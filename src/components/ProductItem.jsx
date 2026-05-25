import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ProductItem = ({ 
  product, 
  index, 
  onAddToCart, 
  onAddToWishlist, 
  onRemove,
  isAddingCart, 
  isAddingWishlist,
  isProcessing,
  showQuantitySelector = true,
  variant = 'default' // 'default' or 'wishlist'
}) => {
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
  };

  const handleNavigate = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group relative flex flex-col bg-base-100 rounded-[2.5rem] p-4 transition-all duration-500 hover:shadow-2xl border border-base-200 hover:border-primary/20 h-full"
    >
      {/* Image Container */}
      <div 
        className="relative aspect-square overflow-hidden rounded-[2rem] bg-base-200 cursor-pointer mb-6"
        onClick={handleNavigate}
      >
        <img 
          src={product.base_image?.small_image_url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop'} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
             <button onClick={handleNavigate} className="btn btn-circle btn-white shadow-lg scale-75 group-hover:scale-100 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
             </button>
             {onAddToWishlist && (
                <button 
                    onClick={(e) => { e.stopPropagation(); onAddToWishlist(product.id); }} 
                    className={`btn btn-circle btn-white shadow-lg scale-75 group-hover:scale-100 transition-transform ${isAddingWishlist ? 'loading' : ''}`}
                    disabled={isAddingWishlist}
                >
                    {!isAddingWishlist && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-error" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
                </button>
             )}
        </div>

        {/* Wishlist Specific Remove Button */}
        {variant === 'wishlist' && onRemove && (
            <button 
                onClick={(e) => { e.stopPropagation(); onRemove(product.id); }}
                className="absolute top-4 right-4 btn btn-circle btn-sm btn-white border-none shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-error hover:text-white"
                disabled={isProcessing}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        )}

        {/* Badge */}
        {product.special_price && (
            <div className="absolute top-4 left-4 badge badge-primary font-bold py-3 px-3">
                -{(100 - (product.special_price/product.price * 100)).toFixed(0)}%
            </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow px-2">
        <div className="mb-4">
            <h2 
                className="text-lg font-bold line-clamp-2 leading-snug cursor-pointer group-hover:text-primary transition-colors min-h-[3rem]"
                onClick={handleNavigate}
            >
                {product.name}
            </h2>
            <div className="flex items-center gap-3 mt-2">
                <span className="text-2xl font-black text-base-content">{formatPrice(product.price)}</span>
                {product.old_price && (
                    <span className="text-sm opacity-30 line-through decoration-1">{formatPrice(product.old_price)}</span>
                )}
            </div>
        </div>
        
        <div className="mt-auto pt-4 border-t border-base-200 flex items-center gap-3">
            {showQuantitySelector && (
                <div className="flex items-center bg-base-200 rounded-full px-2 py-1">
                    <button 
                        onClick={(e) => { e.stopPropagation(); setQuantity(Math.max(1, quantity - 1)); }}
                        className="btn btn-ghost btn-xs btn-circle"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
                    </button>
                    <span className="text-xs font-bold w-6 text-center">{quantity}</span>
                    <button 
                        onClick={(e) => { e.stopPropagation(); setQuantity(quantity + 1); }}
                        className="btn btn-ghost btn-xs btn-circle"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                    </button>
                </div>
            )}

            <button 
                className={`btn btn-primary flex-1 rounded-full btn-sm font-bold shadow-lg shadow-primary/20 ${isAddingCart || isProcessing ? 'loading' : ''}`}
                onClick={(e) => { e.stopPropagation(); onAddToCart(product.id, quantity); }}
                disabled={isAddingCart || isProcessing}
            >
                {!(isAddingCart || isProcessing) && <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>}
                Ajouter{variant === 'wishlist' ? ' au panier' : ''}
            </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductItem;
