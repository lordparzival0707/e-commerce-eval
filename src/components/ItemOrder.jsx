import React from 'react';

const ItemOrder = ({ item }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 p-4 bg-base-200/50 rounded-3xl border border-base-300/50 hover:bg-base-200 transition-colors duration-300">
      {/* Product Image placeholder or real if available */}
      <div className="w-20 h-20 bg-base-300 rounded-2xl overflow-hidden flex-shrink-0 border border-base-300">
        <img 
          src={item.product?.base_image?.small_image_url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop'} 
          alt={item.name} 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-grow text-center sm:text-left space-y-1">
        <h4 className="text-sm font-black uppercase italic tracking-tight">{item.name}</h4>
        <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">SKU: {item.sku || item.product?.sku}</p>
      </div>

      <div className="flex items-center gap-8">
        <div className="text-center sm:text-right">
          <p className="text-[9px] uppercase font-bold opacity-30 tracking-widest mb-0.5">Prix Unitaire</p>
          <p className="font-bold italic text-sm">{formatPrice(item.price)}</p>
        </div>
        
        <div className="text-center sm:text-right">
          <p className="text-[9px] uppercase font-bold opacity-30 tracking-widest mb-0.5">Quantité</p>
          <p className="font-black italic text-lg text-primary">x{item.qty_ordered || item.quantity}</p>
        </div>

        <div className="text-center sm:text-right min-w-[100px]">
          <p className="text-[9px] uppercase font-bold opacity-30 tracking-widest mb-0.5">Total</p>
          <p className="font-black italic text-lg">{formatPrice(item.total || (item.price * (item.qty_ordered || item.quantity)))}</p>
        </div>
      </div>
    </div>
  );
};

export default ItemOrder;
