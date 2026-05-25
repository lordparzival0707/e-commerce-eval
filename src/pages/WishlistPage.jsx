import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getWishlist, removeFromWishlist } from '../api/wishlistService';
import { addToCart } from '../api/cartService';
import { motion, AnimatePresence } from 'framer-motion';
import ProductItem from '../components/ProductItem';

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processingId, setProcessingId] = useState(null);
  const navigate = useNavigate();

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const data = await getWishlist();
      // Handle response format (data.data or data)
      const items = data.data?.items || data.data || data;
      setWishlist(items || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching wishlist:', err);
      setError('Impossible de charger votre liste de souhaits.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (productId) => {
    try {
      setProcessingId(productId);
      await removeFromWishlist(productId);
      setWishlist(prev => prev.filter(item => item.product.id !== productId));
    } catch (err) {
      console.error('Error removing from wishlist:', err);
      alert('Erreur lors de la suppression.');
    } finally {
      setProcessingId(null);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      setProcessingId(productId);
      await addToCart(productId, 1);
      window.dispatchEvent(new Event('cart-updated'));
      alert('Produit ajouté au panier !');
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Erreur lors de l\'ajout au panier.');
    } finally {
      setProcessingId(null);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <span className="loading loading-ring loading-lg text-primary"></span>
        <p className="text-sm animate-pulse opacity-50 font-medium">Récupération de vos favoris...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20">
      <div className="space-y-2">
          <div className="text-xs uppercase tracking-widest opacity-50 flex items-center gap-2 font-medium">
              <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
              <span>/</span>
              <span className="font-bold text-primary italic">Ma Liste de Souhaits</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-black tracking-tighter italic uppercase">Mes <span className="text-primary not-italic text-4xl lg:text-5xl">Coups de Cœur</span></h1>
          <div className="h-1.5 w-24 bg-primary rounded-full"></div>
      </div>

      {wishlist.length === 0 ? (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-base-200 rounded-[3rem] p-16 text-center border-2 border-dashed border-base-300"
        >
          <div className="bg-base-300 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-error opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Votre liste est vide</h2>
          <p className="text-base-content/60 mb-8 max-w-md mx-auto">Parcourez notre catalogue et enregistrez vos articles préférés pour les retrouver plus tard.</p>
          <Link to="/" className="btn btn-primary btn-lg rounded-full px-12 shadow-xl shadow-primary/20 uppercase italic font-black">Explorer la boutique</Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode='popLayout'>
            {wishlist.map((item, index) => (
              <ProductItem 
                key={item.id}
                index={index}
                product={item.product}
                variant="wishlist"
                onAddToCart={handleAddToCart}
                onRemove={handleRemove}
                isProcessing={processingId === item.product.id}
                showQuantitySelector={false}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
