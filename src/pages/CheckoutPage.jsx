import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getCart } from '../api/cartService';
import { saveAddress, saveShipping, savePayment, saveOrder } from '../api/orderService';
import { motion } from 'framer-motion';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    address1: '',
    city: '',
    postcode: '',
    country: 'FR',
    state: 'Idf',
    phone: '',
    email: 'customer@example.com'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getCart();
        const cartData = data.data || data;
        if (!cartData.items || cartData.items.length === 0) {
          navigate('/cart');
          return;
        }
        setCart(cartData);
      } catch (err) {
        console.error('Error fetching cart for checkout:', err);
        navigate('/cart');
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, [navigate]);

  const validate = () => {
    const newErrors = {};
    if (!formData.first_name) newErrors.first_name = 'Prénom requis';
    if (!formData.last_name) newErrors.last_name = 'Nom requis';
    if (!formData.address1) newErrors.address1 = 'Adresse requise';
    if (!formData.city) newErrors.city = 'Ville requise';
    if (!formData.postcode) newErrors.postcode = 'Code postal requis';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSubmitting(true);
      
      const addressData = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        address: [formData.address1],
        city: formData.city,
        state: formData.state,
        country: formData.country,
        postcode: formData.postcode,
        phone: formData.phone || '0000000000',
        save_as_address: false
      };

      await saveAddress({
        billing: { ...addressData, use_for_shipping: true },
        shipping: { ...addressData }
      });

      await saveShipping({ shipping_method: 'free_free' });
      await savePayment({ payment: { method: 'cashondelivery' } });

      const orderResponse = await saveOrder();
      const orderId = orderResponse.data?.id || orderResponse.id;
      window.dispatchEvent(new Event('cart-updated'));
      navigate(`/order-confirmation/${orderId}`);
      
    } catch (err) {
      console.error('Checkout error:', err);
      alert('Une erreur est survenue lors de la validation de votre commande.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="text-sm animate-pulse opacity-50 font-medium italic">Sécurisation de la commande...</p>
      </div>
    );
  }

  const items = cart?.items || [];
  const total = cart?.grand_total || 0;

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20">
      <div className="space-y-2">
          <div className="text-xs uppercase tracking-widest opacity-50 flex items-center gap-2 font-medium">
              <Link to="/cart" className="hover:text-primary transition-colors">Panier</Link>
              <span>/</span>
              <span className="font-bold text-primary italic">Paiement</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-black tracking-tighter italic uppercase">Finaliser <span className="text-primary not-italic text-4xl lg:text-5xl">La Commande</span></h1>
          <div className="h-1.5 w-24 bg-primary rounded-full"></div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
        {/* Left: Form Sections */}
        <div className="lg:col-span-2 space-y-10">
          {/* Shipping Address Section */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-base-100 rounded-[3rem] p-8 lg:p-12 border border-base-200 shadow-sm"
          >
            <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-black italic">01</div>
                <h2 className="text-2xl font-black tracking-tight uppercase italic">Adresse de livraison</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <div className="form-control">
                  <label className="label text-[10px] font-black uppercase tracking-widest opacity-40 ml-1">Prénom</label>
                  <input 
                    type="text" name="first_name" value={formData.first_name} onChange={handleChange}
                    placeholder="John"
                    className={`input input-ghost bg-base-200/50 rounded-2xl focus:bg-base-200 border-none px-6 h-14 ${errors.first_name ? 'ring-1 ring-error' : ''}`} 
                  />
                </div>
                <div className="form-control">
                  <label className="label text-[10px] font-black uppercase tracking-widest opacity-40 ml-1">Nom</label>
                  <input 
                    type="text" name="last_name" value={formData.last_name} onChange={handleChange}
                    placeholder="Doe"
                    className={`input input-ghost bg-base-200/50 rounded-2xl focus:bg-base-200 border-none px-6 h-14 ${errors.last_name ? 'ring-1 ring-error' : ''}`} 
                  />
                </div>
                <div className="form-control md:col-span-2">
                  <label className="label text-[10px] font-black uppercase tracking-widest opacity-40 ml-1">Adresse complète</label>
                  <input 
                    type="text" name="address1" value={formData.address1} onChange={handleChange}
                    placeholder="123 Rue du Faubourg Saint-Honoré"
                    className={`input input-ghost bg-base-200/50 rounded-2xl focus:bg-base-200 border-none px-6 h-14 ${errors.address1 ? 'ring-1 ring-error' : ''}`} 
                  />
                </div>
                <div className="form-control">
                  <label className="label text-[10px] font-black uppercase tracking-widest opacity-40 ml-1">Ville</label>
                  <input 
                    type="text" name="city" value={formData.city} onChange={handleChange}
                    placeholder="Paris"
                    className={`input input-ghost bg-base-200/50 rounded-2xl focus:bg-base-200 border-none px-6 h-14 ${errors.city ? 'ring-1 ring-error' : ''}`} 
                  />
                </div>
                <div className="form-control">
                  <label className="label text-[10px] font-black uppercase tracking-widest opacity-40 ml-1">Code Postal</label>
                  <input 
                    type="text" name="postcode" value={formData.postcode} onChange={handleChange}
                    placeholder="75008"
                    className={`input input-ghost bg-base-200/50 rounded-2xl focus:bg-base-200 border-none px-6 h-14 ${errors.postcode ? 'ring-1 ring-error' : ''}`} 
                  />
                </div>
            </div>
          </motion.section>

          {/* Payment Section */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-base-100 rounded-[3rem] p-8 lg:p-12 border border-base-200 shadow-sm"
          >
            <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-black italic">02</div>
                <h2 className="text-2xl font-black tracking-tight uppercase italic">Mode de paiement</h2>
            </div>
            
            <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    </div>
                    <div>
                        <p className="font-black uppercase italic text-lg">Paiement à la livraison</p>
                        <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest mt-1">Cash on delivery (COD)</p>
                    </div>
                </div>
                <input type="radio" className="radio radio-primary radio-lg" checked readOnly />
            </div>
            <p className="mt-6 text-sm italic opacity-40 text-center">Aucun frais supplémentaire ne sera appliqué pour ce mode de paiement.</p>
          </motion.section>
        </div>

        {/* Right: Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card bg-neutral text-neutral-content rounded-[3rem] p-4 lg:p-6 shadow-2xl sticky top-28"
          >
            <div className="card-body p-4 space-y-10">
              <div className="space-y-2">
                  <h2 className="text-2xl font-black tracking-tight uppercase italic">Résumé</h2>
                  <div className="h-1 w-12 bg-primary rounded-full"></div>
              </div>
              
              <div className="max-h-64 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                        <p className="text-sm font-black italic uppercase line-clamp-1">{item.name}</p>
                        <p className="text-[10px] opacity-50 uppercase tracking-widest mt-1">Qté: {item.quantity}</p>
                    </div>
                    <span className="font-bold italic text-sm whitespace-nowrap">{formatPrice(item.total)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t border-white/10 pt-8">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Sous-total</span>
                    <span className="font-bold italic text-sm">{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Livraison Express</span>
                    <span className="text-primary font-black italic uppercase text-[10px]">Gratuite</span>
                  </div>
              </div>

              <div className="flex justify-between items-end pt-4">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Total à payer</span>
                <span className="text-4xl font-black italic">{formatPrice(total)}</span>
              </div>

              <button 
                type="submit"
                onClick={handleSubmit}
                className={`btn btn-primary btn-block btn-lg rounded-full shadow-2xl shadow-primary/30 font-black italic uppercase tracking-wider h-20 ${submitting ? 'loading' : ''}`}
                disabled={submitting}
              >
                {submitting ? 'Sécurisation...' : 'Valider mon achat'}
              </button>
              
              <div className="flex flex-col items-center gap-4 pt-4">
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest opacity-30">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    Paiement 100% sécurisé
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
