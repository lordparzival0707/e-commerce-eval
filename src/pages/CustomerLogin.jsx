import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { login } from '../api/customerService';

function CustomerLogin() {
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCredentials(prev => ({ ...prev, [name]: value }));
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            await login(credentials.email, credentials.password);
            // Rediriger vers la page d'où l'utilisateur venait, ou vers l'accueil
            navigate(from, { replace: true });
            // Déclencher un événement pour mettre à jour le header si nécessaire
            window.dispatchEvent(new Event('auth-changed'));
        } catch (err) {
            console.error('Login error:', err);
            setError(err.response?.data?.message || err.response?.data?.error || 'Identifiants invalides ou erreur serveur.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-base-100 flex flex-col lg:flex-row font-sans">
            {/* Left Side: Visual/Branding (Hidden on small screens) */}
            <div className="hidden lg:flex lg:w-1/2 bg-primary items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10">
                    <div className="absolute top-[-10%] left-[-10%] w-64 h-64 rounded-full bg-white blur-3xl"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 rounded-full bg-white blur-3xl"></div>
                </div>
                
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-primary-content max-w-md"
                >
                    <Link to="/" className="text-4xl font-black tracking-tighter mb-8 block">
                        LUXE<span className="opacity-70">STORE</span>
                    </Link>
                    <h2 className="text-5xl font-bold leading-tight mb-6">
                        L'élégance à portée de clic.
                    </h2>
                    <p className="text-xl opacity-80 mb-8">
                        Connectez-vous pour accéder à vos commandes, gérer votre profil et profiter d'une expérience personnalisée.
                    </p>
                    
                    <div className="flex gap-4">
                        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex-1">
                            <div className="text-2xl font-bold">100%</div>
                            <div className="text-xs uppercase tracking-wider opacity-60">Sécurisé</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex-1">
                            <div className="text-2xl font-bold">24/7</div>
                            <div className="text-xs uppercase tracking-wider opacity-60">Support</div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Right Side: Login Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 sm:p-12 bg-base-100">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    {/* Header for mobile */}
                    <div className="lg:hidden text-center mb-8">
                        <Link to="/" className="text-3xl font-black tracking-tighter text-primary inline-block">
                            LUXE<span className="text-base-content">STORE</span>
                        </Link>
                    </div>

                    <div className="mb-10 text-center lg:text-left">
                        <h1 className="text-3xl font-bold mb-2">Bienvenue !</h1>
                        <p className="text-base-content/60">Veuillez entrer vos identifiants pour continuer.</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="alert alert-error mb-6 shadow-lg border-none text-error-content py-4"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span className="text-sm font-bold">{error}</span>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold">Email</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none opacity-40">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" /></svg>
                                </div>
                                <input 
                                    type="email" 
                                    name="email"
                                    placeholder="votre@email.com" 
                                    className="input input-bordered w-full pl-11 bg-base-200 focus:bg-base-100 transition-all border-base-300 focus:border-primary h-12 rounded-xl" 
                                    value={credentials.email}
                                    onChange={handleChange}
                                    required 
                                />
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold">Mot de passe</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none opacity-40">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                </div>
                                <input 
                                    type="password" 
                                    name="password"
                                    placeholder="••••••••" 
                                    className="input input-bordered w-full pl-11 bg-base-200 focus:bg-base-100 transition-all border-base-300 focus:border-primary h-12 rounded-xl" 
                                    value={credentials.password}
                                    onChange={handleChange}
                                    required 
                                />
                            </div>
                            <label className="label mt-1">
                                <Link to="#" className="label-text-alt link link-primary no-underline font-medium hover:underline">Mot de passe oublié ?</Link>
                            </label>
                        </div>

                        <button 
                            type="submit" 
                            className={`btn btn-primary btn-block h-12 rounded-xl shadow-lg shadow-primary/20 text-lg font-bold mt-4 ${loading ? 'loading' : ''}`}
                            disabled={loading}
                        >
                            {loading ? '' : 'Se connecter'}
                        </button>
                    </form>

                    <div className="divider my-10 opacity-50">OU</div>

                    <div className="text-center">
                        <p className="text-base-content/60 font-medium">
                            Pas encore de compte ? 
                            <Link to="#" className="text-primary font-bold ml-2 hover:underline">Créer un compte</Link>
                        </p>
                    </div>

                    {/* Back Link */}
                    <div className="text-center mt-12">
                        <Link to="/" className="btn btn-ghost btn-sm gap-2 opacity-60 hover:opacity-100 transition-opacity">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                            Retour à l'accueil
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default CustomerLogin;
