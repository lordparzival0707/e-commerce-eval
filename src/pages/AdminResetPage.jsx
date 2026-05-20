import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { performGlobalReset } from '../api/resetService';

function AdminResetPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isResetting, setIsResetting] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    const handleReset = async () => {
        setIsResetting(true);
        setStatus({ type: '', message: '' });
        
        try {
            const result = await performGlobalReset();
            setStatus({ type: 'success', message: result.message });
            setTimeout(() => setIsModalOpen(false), 2000);
        } catch (err) {
            console.error('Reset failed:', err);
            setStatus({ 
                type: 'error', 
                message: err.response?.data?.message || 'La réinitialisation a échoué. Veuillez vérifier la connexion aux serveurs.' 
            });
        } finally {
            setIsResetting(false);
        }
    };

    const stats = [
        { label: 'Produits', value: '124', growth: '+12%', color: 'primary', icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
        )},
        { label: 'Commandes', value: '45', growth: '+8%', color: 'secondary', icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
        )},
        { label: 'Revenus', value: '12.5k€', growth: '+24%', color: 'accent', icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        )}
    ];

    return (
        <div className="space-y-12 pb-20 font-sans">
            {/* Hero Section Header */}
            <section className="relative overflow-hidden rounded-[2.5rem] bg-neutral text-neutral-content p-10 lg:p-16 flex flex-col justify-center min-h-[300px]">
                <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-64 w-64" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                </div>
                
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative z-10 space-y-4"
                >
                    <span className="badge badge-primary border-none py-3 px-4 rounded-full font-bold uppercase tracking-widest text-[10px]">Backoffice Admin</span>
                    <h1 className="text-4xl lg:text-6xl font-black tracking-tighter uppercase italic leading-none">
                        Tableau de <span className="text-primary">Bord</span>
                    </h1>
                    <p className="text-lg opacity-70 max-w-xl font-medium leading-relaxed">
                        Bienvenue dans votre centre de contrôle. Surveillez vos performances et gérez l'état global de votre boutique en temps réel.
                    </p>
                </motion.div>
            </section>

            {/* Stats Cards Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative bg-base-100 p-8 rounded-[2rem] border border-base-200 shadow-xl hover:shadow-2xl transition-all duration-300"
                    >
                        <div className={`h-14 w-14 rounded-2xl bg-${stat.color}/10 flex items-center justify-center text-${stat.color} mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                            {stat.icon}
                        </div>
                        <p className="text-xs font-bold uppercase tracking-widest opacity-50 mb-1">{stat.label}</p>
                        <div className="flex items-baseline gap-3">
                            <h3 className="text-4xl font-black tracking-tight italic">{stat.value}</h3>
                            <span className={`text-xs font-bold text-${stat.color} bg-${stat.color}/10 py-1 px-2 rounded-lg`}>{stat.growth}</span>
                        </div>
                        <div className={`absolute bottom-0 left-8 right-8 h-1 bg-${stat.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                    </motion.div>
                ))}
            </section>

            {/* Main Action Section (Reset) */}
            <section className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6 px-4">
                    <div className="space-y-2">
                        <h2 className="text-4xl font-black tracking-tight uppercase italic">Maintenance</h2>
                        <div className="h-1.5 w-24 bg-error rounded-full"></div>
                        <p className="text-base-content/60 max-w-sm pt-2">Outils de gestion critique pour la maintenance de votre environnement de test.</p>
                    </div>
                </div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="group relative overflow-hidden rounded-[3rem] bg-base-300 shadow-2xl p-10 lg:p-16 border border-base-200"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-error/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    
                    <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
                        <div className="bg-error/10 h-24 w-24 lg:h-32 lg:w-32 rounded-[2rem] flex items-center justify-center text-error shrink-0 shadow-inner group-hover:rotate-6 transition-transform duration-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 lg:h-16 lg:w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </div>
                        
                        <div className="space-y-4 text-center lg:text-left">
                            <h3 className="text-3xl font-black tracking-tight uppercase italic">Réinitialiser l'environnement</h3>
                            <p className="text-base-content/60 text-lg max-w-xl leading-relaxed font-medium">
                                Cette action supprimera l'intégralité des données (produits, catégories, commandes) créées durant cette session pour restaurer l'état initial. 
                                <span className="font-bold text-error block mt-2 underline decoration-2 underline-offset-4 uppercase tracking-tighter italic">Attention: cette opération est irréversible.</span>
                            </p>
                        </div>
                        
                        <div className="lg:ml-auto">
                            <button 
                                onClick={() => setIsModalOpen(true)}
                                className="btn btn-error btn-lg rounded-full px-12 shadow-2xl shadow-error/20 hover:scale-105 transition-all duration-300 font-black uppercase italic tracking-widest border-2"
                            >
                                Réinitialiser maintenant
                            </button>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Confirmation Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="modal modal-open items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="modal-box  max-w-lg p-0 overflow-hidden rounded-[3rem] border border-base-300 shadow-2xl relative"
                        >
                            <div className="bg-error p-10 flex flex-col items-center text-center text-error-content space-y-6">
                                <div className="bg-white/20 p-6 rounded-[2rem] backdrop-blur-md">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                </div>
                                <div>
                                    <h3 className="text-4xl font-black tracking-tighter uppercase italic mb-2">Confirmation !</h3>
                                    <p className="text-xs font-bold opacity-60 uppercase tracking-[0.3em]">Action Hautement Critique</p>
                                </div>
                            </div>
                            
                            <div className="p-10 lg:p-12 space-y-8">
                                <p className="text-xl text-base-content/70 leading-relaxed text-center font-medium">
                                    Voulez-vous vraiment effacer <span className="text-error font-black italic uppercase">toutes les données</span> de test ? 
                                    <br /><br />
                                    Cette action restaurera la configuration d'origine et ne pourra pas être annulée.
                                </p>

                                {status.message && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-error'} rounded-2xl shadow-inner border-none`}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={status.type === 'success' ? "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" : "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"} /></svg>
                                        <span className="font-bold text-sm">{status.message}</span>
                                    </motion.div>
                                )}
                                
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button 
                                        onClick={() => setIsModalOpen(false)}
                                        className="btn btn-ghost btn-lg flex-1 rounded-full font-black uppercase tracking-widest border border-base-300"
                                        disabled={isResetting}
                                    >
                                        Annuler
                                    </button>
                                    <button 
                                        onClick={handleReset}
                                        className={`btn btn-error btn-lg flex-1 rounded-full font-black uppercase tracking-widest shadow-xl shadow-error/20 ${isResetting ? 'loading' : ''}`}
                                        disabled={isResetting}
                                    >
                                        {isResetting ? 'Réinitialisation...' : 'Tout effacer'}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="modal-backdrop bg-neutral/80 backdrop-blur-md" 
                            onClick={() => !isResetting && setIsModalOpen(false)}
                        ></motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default AdminResetPage;
