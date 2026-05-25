import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductsByCategory } from '../api/productService';
import { addToCart } from '../api/cartService';
import { addProductToWishlist } from '../api/wishlistService';
import { motion } from 'framer-motion';
import ProductItem from '../components/ProductItem';

const ProductListPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addingToCart, setAddingToCart] = useState({});
  const [addingToWishlist, setAddingToWishlist] = useState({});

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
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Erreur lors de l\'ajout au panier.');
    } finally {
      setAddingToCart(prev => ({ ...prev, [productId]: false }));
    }
  };

  const handleAddToWishlist = async (productId) => {
    try {
      setAddingToWishlist(prev => ({ ...prev, [productId]: true }));
      await addProductToWishlist(productId);
      alert('Produit ajouté à votre liste de souhaits !');
    } catch (err) {
      console.error('Error adding to wishlist:', err);
      alert('Erreur lors de l\'ajout à la liste de souhaits.');
    } finally {
      setAddingToWishlist(prev => ({ ...prev, [productId]: false }));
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
            <ProductItem 
              key={product.id} 
              index={index}
              product={product} 
              onAddToCart={handleAddToCart}
              onAddToWishlist={handleAddToWishlist}
              isAddingCart={addingToCart[product.id]}
              isAddingWishlist={addingToWishlist[product.id]}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductListPage;
