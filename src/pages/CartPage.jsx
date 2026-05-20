import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getCart, updateCart, removeFromCart } from '../api/cartService';
import { motion, AnimatePresence } from 'framer-motion';

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await getCart();
      setCart(data.data || data);
      setError(null);
    } catch (err) {
      console.error('Error fetching cart:', err);
      setError('Impossible de charger le panier.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleUpdateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return;
    try {
      await updateCart({ qty: { [itemId]: quantity } });
      await fetchCart();
      window.dispatchEvent(new Event('cart-updated'));
    } catch (err) {
      console.error('Error updating quantity:', err);
      alert('Erreur lors de la mise à jour de la quantité.');
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await removeFromCart(itemId);
      await fetchCart();
      window.dispatchEvent(new Event('cart-updated'));
    } catch (err) {
      console.error('Error removing item:', err);
      alert('Erreur lors de la suppression de l\'article.');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
  };

  if (loading && !cart) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="text-sm animate-pulse opacity-50 font-medium italic">Préparation de votre sélection...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center p-12 bg-error/5 rounded-[3rem] border border-error/20">
        <h3 className="text-2xl font-black italic uppercase mb-2">Oups</h3>
        <p className="text-base-content/60 mb-8 italic">{error}</p>
        <button onClick={fetchCart} className="btn btn-error btn-outline rounded-full px-10">Réessayer</button>
      </div>
    );
  }

  const items = cart?.items || [];
  const total = cart?.grand_total || items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 text-center py-32 space-y-8">
        <div className="bg-base-200 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-4 border border-base-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
        </div>
        <h1 className="text-5xl font-black tracking-tighter italic uppercase">Votre panier <span className="text-primary not-italic">est vide</span></h1>
        <p className="text-lg opacity-50 italic max-w-md mx-auto">Laissez-vous tenter par nos dernières collections et trouvez la pièce qui vous correspond.</p>
        <Link to="/" className="btn btn-primary btn-lg rounded-full px-12 shadow-2xl shadow-primary/30 uppercase italic font-black">Commencer le shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20">
      <div className="space-y-2">
          <div className="text-xs uppercase tracking-widest opacity-50 flex items-center gap-2 font-medium">
              <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
              <span>/</span>
              <span className="font-bold text-primary italic">Mon Panier</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-black tracking-tighter italic uppercase">Votre <span className="text-primary not-italic text-4xl lg:text-5xl">Sélection</span></h1>
          <div className="h-1.5 w-24 bg-primary rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
        {/* Left: Items List */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {items.map((item, index) => (
              <motion.div 
                key={item.id} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-base-100 rounded-[2.5rem] p-6 flex flex-col sm:flex-row items-center gap-8 border border-base-200 transition-all duration-500 hover:shadow-2xl hover:border-primary/20"
              >
                {/* Product Image */}
                <div className="w-40 h-40 bg-base-200 rounded-[2rem] overflow-hidden flex-shrink-0 border border-base-300 group-hover:shadow-lg transition-all duration-500">
                  <img 
                    src={item.product.base_image?.small_image_url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop'} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Details */}
                <div className="flex-grow space-y-4 text-center sm:text-left w-full">
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black tracking-tight uppercase italic hover:text-primary transition-colors line-clamp-1">
                        <Link to={`/product/${item.product.id}`}>{item.name}</Link>
                      </h2>
                      <p className="text-xs font-bold opacity-30 tracking-widest uppercase">Réf: {item.product.sku}</p>
                    </div>
                    <button 
                      onClick={() => handleRemoveItem(item.id)}
                      className="btn btn-ghost btn-circle btn-sm text-error opacity-0 group-hover:opacity-100 transition-all transform scale-75 group-hover:scale-100"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-bold opacity-50 uppercase tracking-widest">Prix: {formatPrice(item.price)}</span>
                        <div className="h-4 w-px bg-base-300"></div>
                        <div className="flex items-center bg-base-200 rounded-full p-1 border border-base-300">
                            <button 
                                onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                className="btn btn-ghost btn-circle btn-xs hover:bg-base-300"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
                            </button>
                            <span className="text-sm font-black w-10 text-center italic">{item.quantity}</span>
                            <button 
                                onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                className="btn btn-ghost btn-circle btn-xs hover:bg-base-300"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                            </button>
                        </div>
                    </div>
                    <span className="text-2xl font-black text-primary italic">
                        {formatPrice(item.total)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card bg-base-200 rounded-[3rem] p-4 lg:p-6 border border-base-300 shadow-xl sticky top-28"
          >
            <div className="card-body p-4 space-y-8">
              <div className="space-y-2">
                  <h2 className="text-2xl font-black tracking-tight uppercase italic">Récapitulatif</h2>
                  <div className="h-1 w-12 bg-primary rounded-full"></div>
              </div>
              
              <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold opacity-50 uppercase tracking-widest">Articles ({items.length})</span>
                    <span className="font-bold italic">{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold opacity-50 uppercase tracking-widest">Expédition</span>
                    <span className="text-success font-black italic uppercase text-xs">Offerte</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold opacity-50 uppercase tracking-widest">Taxes</span>
                    <span className="font-bold italic">Incluses</span>
                  </div>
              </div>

              <div className="divider opacity-50"></div>
              
              <div className="flex justify-between items-end">
                <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">Total Estimé</span>
                <span className="text-4xl font-black italic">{formatPrice(total)}</span>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="btn btn-primary btn-block btn-lg rounded-full shadow-2xl shadow-primary/30 font-black italic uppercase tracking-wider h-16"
              >
                Valider la commande
              </button>
              
              <div className="flex flex-col items-center gap-4 pt-4">
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Paiements sécurisés</p>
                <div className="flex gap-4 opacity-30">
                    <svg className="h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M1 4h22v16H1z"/></svg>
                    <svg className="h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M1 4h22v16H1z"/></svg>
                    <svg className="h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M1 4h22v16H1z"/></svg>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
