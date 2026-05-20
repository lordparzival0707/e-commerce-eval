import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { adminLogin } from '../api/authService';

function AdminLoginPage() {
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({
        email: 'admin@example.com',
        password: 'admin123'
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
            await adminLogin(credentials.email, credentials.password);
            navigate('/admin');
        } catch (err) {
            console.error('Login error:', err);
            setError(err.response?.data?.message || err.response?.data?.error || 'Identifiants invalides ou erreur serveur.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-base-200 flex flex-col justify-center items-center p-4 font-sans">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Logo Area */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-3 mb-2">
                        <div className="bg-primary p-3 rounded-2xl shadow-xl shadow-primary/20">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary-content" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-black tracking-tighter">ADMIN<span className="text-primary">PANEL</span></h1>
                    </div>
                    <p className="text-base-content/60 font-medium">Connectez-vous pour gérer votre boutique</p>
                </div>

                {/* Error Message */}
                {error && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="alert alert-error mb-6 shadow-lg border-none text-error-content py-3"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <span className="text-sm font-bold">{error}</span>
                    </motion.div>
                )}

                {/* Login Card */}
                <div className="card bg-base-100 shadow-2xl border border-base-300 overflow-hidden">
                    <div className="card-body p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="form-control">
                                <label className="label pt-0">
                                    <span className="label-text font-bold opacity-70">Email</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none opacity-40">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" /></svg>
                                    </div>
                                    <input 
                                        type="email" 
                                        name="email"
                                        placeholder="admin@example.com" 
                                        className="input input-bordered w-full pl-11 bg-base-200 focus:bg-base-100 transition-all border-base-300 focus:border-primary" 
                                        value={credentials.email}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                            </div>

                            <div className="form-control">
                                <label className="label pt-0">
                                    <span className="label-text font-bold opacity-70">Mot de passe</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none opacity-40">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                    </div>
                                    <input 
                                        type="password" 
                                        name="password"
                                        placeholder="••••••••" 
                                        className="input input-bordered w-full pl-11 bg-base-200 focus:bg-base-100 transition-all border-base-300 focus:border-primary" 
                                        value={credentials.password}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <label className="label justify-end">
                                    <a href="#" className="label-text-alt link link-primary no-underline font-semibold hover:underline">Mot de passe oublié ?</a>
                                </label>
                            </div>

                            <button 
                                type="submit" 
                                className={`btn btn-primary btn-block h-12 shadow-lg shadow-primary/30 text-lg font-bold ${loading ? 'loading' : ''}`}
                                disabled={loading}
                            >
                                {loading ? 'Connexion en cours...' : 'Se connecter'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Footer Link */}
                <div className="text-center mt-8">
                    <Link to="/" className="btn btn-ghost btn-sm gap-2 opacity-60 hover:opacity-100 transition-opacity">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        Retour à la boutique
                    </Link>
                </div>
            </motion.div>

            {/* Hint for Dev */}
            <div className="mt-auto pb-4">
                <div className="badge badge-outline gap-2 opacity-40 text-[10px] py-3 px-4 uppercase tracking-widest font-bold border-base-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Default Bagisto Credentials Loaded
                </div>
            </div>
        </div>
    );
}

export default AdminLoginPage;
