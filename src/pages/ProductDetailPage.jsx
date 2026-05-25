import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductById } from '../api/productService';
import { addToCart } from '../api/cartService';
import { addProductToWishlist } from '../api/wishlistService';
import { motion } from 'framer-motion';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [isAddingWishlist, setIsAddingWishlist] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data.data || data);
        setError(null);
      } catch (err) {
        console.error('Error fetching product details:', err);
        setError('Impossible de charger les détails du produit.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      setIsAdding(true);
      await addToCart(product.id, quantity);
      window.dispatchEvent(new Event('cart-updated'));
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Erreur lors de l\'ajout au panier.');
    } finally {
      setIsAdding(false);
    }
  };

  const handleAddToWishlist = async () => {
    try {
      setIsAddingWishlist(true);
      await addProductToWishlist(product.id);
      alert('Produit ajouté à votre liste de souhaits !');
    } catch (err) {
      console.error('Error adding to wishlist:', err);
      alert('Erreur lors de l\'ajout à la liste de souhaits.');
    } finally {
      setIsAddingWishlist(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <span className="loading loading-bars loading-lg text-primary"></span>
        <p className="text-sm animate-pulse opacity-50 font-medium">Préparation de l'article...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center p-8 bg-error/5 rounded-[2.5rem] border border-error/20">
        <h3 className="text-xl font-bold mb-2">Erreur</h3>
        <p className="text-base-content/60 mb-6">{error || 'Produit non trouvé.'}</p>
        <button onClick={() => navigate(-1)} className="btn btn-error btn-outline rounded-full px-8">Retour</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20">
      {/* Breadcrumbs */}
      <div className="text-xs uppercase tracking-widest opacity-50 flex items-center gap-2">
        <Link to="/" className="hover:text-primary transition-colors font-medium">Accueil</Link>
        <span>/</span>
        <button onClick={() => navigate(-1)} className="hover:text-primary transition-colors font-medium uppercase tracking-widest">Boutique</button>
        <span>/</span>
        <span className="font-bold text-primary truncate max-w-[200px]">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: Product Showcase */}
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
        >
            <div className="bg-base-200 rounded-[3rem] p-12 flex items-center justify-center overflow-hidden border border-base-300 shadow-inner group relative aspect-square">
                <img 
                    src={product.base_image?.large_image_url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop'} 
                    alt={product.name} 
                    className="max-h-full object-contain transition-transform duration-700 group-hover:scale-110"
                />
                
                {product.special_price && (
                    <div className="absolute top-8 left-8 badge badge-primary font-black py-4 px-5 rounded-full text-lg shadow-xl shadow-primary/30">
                        OFFRE LIMITÉE
                    </div>
                )}
            </div>
            
            {/* Gallery Placeholders/Thumbnails if available */}
            <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="aspect-square bg-base-200 rounded-2xl border border-base-300 overflow-hidden cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
                         <img src={product.base_image?.small_image_url} alt="detail" className="w-full h-full object-cover grayscale" />
                    </div>
                ))}
            </div>
        </motion.div>

        {/* Right: Product Info */}
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-8 lg:sticky lg:top-28"
        >
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-6xl font-black tracking-tighter leading-tight italic uppercase">
                {product.name}
            </h1>
            <div className="flex items-center gap-4">
                <span className="text-sm font-bold opacity-30 tracking-widest uppercase">Réf: {product.sku}</span>
                <div className="badge badge-success badge-outline rounded-full font-bold px-4 py-3">En stock</div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-4">
                <span className="text-4xl lg:text-5xl font-black text-primary italic">
                    {formatPrice(product.price)}
                </span>
                {product.old_price && (
                    <span className="text-xl opacity-30 line-through decoration-2 italic">
                        {formatPrice(product.old_price)}
                    </span>
                )}
            </div>
            <p className="text-xs opacity-50 font-medium">TVA incluse. Livraison calculée au panier.</p>
          </div>

          <div className="divider"></div>

          <div className="space-y-4">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-primary">Description</h2>
            <div 
              className="prose prose-sm max-w-none text-base-content/70 leading-relaxed italic"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </div>

          <div className="divider"></div>

          <div className="flex flex-col sm:flex-row gap-6 items-center">
            {/* Elegant Quantity Selector */}
            <div className="flex items-center bg-base-200 rounded-full p-2 border border-base-300 w-full sm:w-auto">
                <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="btn btn-ghost btn-circle btn-sm hover:bg-base-300"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
                </button>
                <input 
                    type="number" 
                    value={quantity} 
                    readOnly
                    className="bg-transparent text-center font-bold text-lg w-16 focus:outline-none"
                />
                <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="btn btn-ghost btn-circle btn-sm hover:bg-base-300"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                </button>
            </div>
            
            <button 
              className={`btn btn-primary btn-lg flex-1 rounded-full text-lg font-black shadow-2xl shadow-primary/30 h-16 uppercase italic tracking-wider ${isAdding ? 'loading' : ''}`}
              onClick={handleAddToCart}
              disabled={isAdding}
            >
              {!isAdding && (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              )}
              {isAdding ? 'Ajout...' : 'Ajouter au panier'}
            </button>

            <button 
              className={`btn btn-outline btn-circle btn-lg border-base-300 hover:bg-error hover:border-error hover:text-white transition-all duration-500 group ${isAddingWishlist ? 'loading' : ''}`}
              onClick={handleAddToWishlist}
              disabled={isAddingWishlist}
            >
              {!isAddingWishlist && (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-error group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              )}
            </button>
          </div>

          {/* Luxury Perks */}
          <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-base-200/50 border border-base-300/50">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                   <span className="text-[10px] font-bold uppercase tracking-widest">Origine Certifiée</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-base-200/50 border border-base-300/50">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                   <span className="text-[10px] font-bold uppercase tracking-widest">Écrin de Luxe</span>
              </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
