import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductsByCategory } from '../api/productService';
import { addToCart } from '../api/cartService';
import { motion } from 'framer-motion';

const ProductListPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addingToCart, setAddingToCart] = useState({});

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProductsByCategory(id);
        setProducts(data.data || data);
        setError(null);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Impossible de charger les produits de cette catégorie.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [id]);

  const handleAddToCart = async (productId, quantity) => {
    try {
      setAddingToCart(prev => ({ ...prev, [productId]: true }));
      await addToCart(productId, quantity);
      window.dispatchEvent(new Event('cart-updated'));
      // Optional: Custom toast instead of alert for better UI
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Erreur lors de l\'ajout au panier.');
    } finally {
      setAddingToCart(prev => ({ ...prev, [productId]: false }));
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <span className="loading loading-infinity loading-lg text-primary"></span>
        <p className="text-sm animate-pulse opacity-50 font-medium">Sélection de vos articles...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center p-8 bg-error/5 rounded-3xl border border-error/20">
        <h3 className="text-xl font-bold mb-2 text-error">Oups !</h3>
        <p className="text-base-content/60 mb-6">{error}</p>
        <button onClick={() => navigate(-1)} className="btn btn-error btn-outline rounded-full px-8">Retourner</button>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-20">
      {/* Header & Breadcrumbs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
            <div className="text-xs uppercase tracking-widest opacity-50 flex items-center gap-2">
                <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
                <span>/</span>
                <span className="font-bold text-primary">Boutique</span>
            </div>
            <h1 className="text-5xl font-black tracking-tighter italic uppercase">Articles <span className="text-primary font-black not-italic text-4xl">.</span></h1>
            <div className="h-1.5 w-20 bg-primary rounded-full"></div>
        </div>
        
        <div className="flex items-center gap-4">
            <span className="text-sm opacity-50 font-medium">{products.length} articles trouvés</span>
            <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="btn btn-ghost btn-sm rounded-full border border-base-300 gap-2">
                    Trier par
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </div>
                <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow-xl bg-base-100 rounded-box w-52 border border-base-200 mt-2">
                    <li><a>Le plus récent</a></li>
                    <li><a>Prix : Croissant</a></li>
                    <li><a>Prix : Décroissant</a></li>
                </ul>
            </div>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-32 bg-base-200 rounded-[3rem] border-2 border-dashed border-base-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 opacity-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
          <p className="text-xl font-bold opacity-30">Cette collection est vide pour le moment</p>
          <button onClick={() => navigate('/')} className="btn btn-primary btn-outline mt-6 rounded-full px-10">Explorer l'accueil</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard 
              key={product.id} 
              index={index}
              product={product} 
              onAddToCart={handleAddToCart}
              formatPrice={formatPrice}
              isAdding={addingToCart[product.id]}
              onNavigate={() => navigate(`/product/${product.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ProductCard = ({ product, index, onAddToCart, formatPrice, isAdding, onNavigate }) => {
  const [quantity, setQuantity] = useState(1);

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
        onClick={onNavigate}
      >
        <img 
          src={product.base_image?.small_image_url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop'} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
             <button onClick={onNavigate} className="btn btn-circle btn-white shadow-lg scale-75 group-hover:scale-100 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
             </button>
        </div>

        {/* Badge */}
        {product.special_price && (
            <div className="absolute top-4 left-4 badge badge-primary font-bold py-3 px-3">-{(100 - (product.special_price/product.price * 100)).toFixed(0)}%</div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow px-2">
        <div className="mb-4">
            <h2 
                className="text-lg font-bold line-clamp-2 leading-snug cursor-pointer group-hover:text-primary transition-colors min-h-[3rem]"
                onClick={onNavigate}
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
            <div className="flex items-center bg-base-200 rounded-full px-2 py-1">
                <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="btn btn-ghost btn-xs btn-circle"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
                </button>
                <span className="text-xs font-bold w-6 text-center">{quantity}</span>
                <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="btn btn-ghost btn-xs btn-circle"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                </button>
            </div>

            <button 
                className={`btn btn-primary flex-1 rounded-full btn-sm font-bold shadow-lg shadow-primary/20 ${isAdding ? 'loading' : ''}`}
                onClick={() => onAddToCart(product.id, quantity)}
                disabled={isAdding}
            >
                {!isAdding && <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>}
                Ajouter
            </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductListPage;
