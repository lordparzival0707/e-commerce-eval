import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategories } from '../api/categoryService';
import { motion } from 'framer-motion';

const HomePage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const data = await getCategories();
        setCategories(data.data || data);
        setError(null);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setError('Impossible de charger les catégories. Veuillez réessayer plus tard.');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <span className="loading loading-ring loading-lg text-primary"></span>
        <p className="text-sm animate-pulse opacity-50 font-medium">Chargement de votre univers luxe...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center p-8 bg-error/5 rounded-3xl border border-error/20">
        <div className="bg-error/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-error" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
        <h3 className="text-xl font-bold mb-2">Oups !</h3>
        <p className="text-base-content/60 mb-6">{error}</p>
        <button onClick={() => window.location.reload()} className="btn btn-error btn-outline rounded-full px-8">Réessayer</button>
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[3rem] bg-neutral text-neutral-content h-[500px] flex items-center">
        <div className="absolute inset-0 z-0 opacity-40">
            <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" 
                alt="Luxury Fashion" 
                className="w-full h-full object-cover"
            />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-neutral to-transparent z-1"></div>
        
        <div className="relative z-10 px-12 lg:px-20 max-w-2xl space-y-6">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
                <span className="badge badge-primary border-none py-3 px-4 rounded-full font-bold mb-4">NOUVELLE COLLECTION</span>
                <h1 className="text-5xl lg:text-7xl font-black tracking-tighter leading-none mb-4">
                    REDÉFINISSEZ <br /> VOTRE <span className="text-primary italic">STYLE</span>
                </h1>
                <p className="text-lg opacity-80 max-w-md">
                    Découvrez une sélection exclusive de pièces intemporelles et d'accessoires de luxe conçus pour ceux qui exigent l'excellence.
                </p>
                <div className="pt-6 flex gap-4">
                    <button className="btn btn-primary btn-lg rounded-full px-10 shadow-xl shadow-primary/20">Découvrir</button>
                    <button className="btn btn-ghost btn-lg rounded-full px-10 border border-white/20">En savoir plus</button>
                </div>
            </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-2">
                <h2 className="text-4xl font-black tracking-tight uppercase italic">Nos Univers</h2>
                <div className="h-1.5 w-24 bg-primary rounded-full"></div>
                <p className="text-base-content/60 max-w-sm pt-2">Explorez nos collections curatées pour chaque occasion et chaque style.</p>
            </div>
            <div className="hidden md:flex gap-2">
                <div className="bg-base-200 p-3 rounded-full cursor-pointer hover:bg-base-300 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                </div>
                <div className="bg-primary p-3 rounded-full cursor-pointer text-primary-content hover:scale-105 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <motion.div 
              key={category.id} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[400px] overflow-hidden rounded-[2.5rem] cursor-pointer bg-base-300 shadow-xl"
              onClick={() => navigate(`/category/${category.id}`)}
            >
              <img 
                src={category.image_url || 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1788&auto=format&fit=crop'} 
                alt={category.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-500">
                <span className="text-primary font-bold text-xs tracking-widest uppercase mb-1 block opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">Explorer</span>
                <h3 className="text-2xl font-black text-white tracking-tight uppercase italic">{category.name}</h3>
                <div className="w-0 group-hover:w-full h-0.5 bg-primary mt-2 transition-all duration-500"></div>
              </div>

              <div className="absolute top-6 right-6 h-12 w-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all scale-50 group-hover:scale-100">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-base-200 rounded-[3rem] p-12 lg:p-16 flex flex-wrap justify-center gap-12 lg:gap-24">
        <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg>
            </div>
            <div>
                <p className="font-bold uppercase text-xs tracking-widest">Livraison Gratuite</p>
                <p className="text-[10px] opacity-50">Dès 200€ d'achat</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <div>
                <p className="font-bold uppercase text-xs tracking-widest">Paiement Sécurisé</p>
                <p className="text-[10px] opacity-50">Cryptage SSL 256 bits</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            </div>
            <div>
                <p className="font-bold uppercase text-xs tracking-widest">Retours Faciles</p>
                <p className="text-[10px] opacity-50">Sous 30 jours</p>
            </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
