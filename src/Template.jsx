import { Link, Outlet, useLocation, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from 'react';
import { getCart } from './api/cartService';
import { getCategories } from './api/categoryService';
import { isCustomerAuthenticated, logout } from './api/customerService';

function Template() {
    const [cartCount, setCartCount] = useState(0);
    const [categories, setCategories] = useState([]);
    const [isAuthenticated, setIsAuthenticated] = useState(isCustomerAuthenticated());
    const [user, setUser] = useState(null);
    const location = useLocation();
    const navigate = useNavigate();

    const updateCartCount = async () => {
        try {
            const data = await getCart();
            const items = data.data?.items || data.items || [];
            const count = items.reduce((acc, item) => acc + item.quantity, 0);
            setCartCount(count);
        } catch (err) {
            console.error('Error fetching cart count:', err);
        }
    };

    const fetchCategories = async () => {
        try {
            const data = await getCategories();
            setCategories(data.data || data);
        } catch (err) {
            console.error('Error fetching categories for sidebar:', err);
        }
    };

    const checkAuth = () => {
        const auth = isCustomerAuthenticated();
        setIsAuthenticated(auth);
        if (auth) {
            const userData = localStorage.getItem('customer_user');
            if (userData) setUser(JSON.parse(userData));
        } else {
            setUser(null);
        }
    };

    const handleLogout = async () => {
        await logout();
        checkAuth();
        navigate('/');
    };

    useEffect(() => {
        updateCartCount();
        fetchCategories();
        checkAuth();

        window.addEventListener('cart-updated', updateCartCount);
        window.addEventListener('auth-changed', checkAuth);

        return () => {
            window.removeEventListener('cart-updated', updateCartCount);
            window.removeEventListener('auth-changed', checkAuth);
        };
    }, []);

    return (
        <div className="drawer lg:drawer-open min-h-screen bg-base-100 font-sans">
            <input id="my-drawer" type="checkbox" className="drawer-toggle" />

            <div className="drawer-content flex flex-col">
                {/* Modern Navbar */}
                <header className="navbar bg-base-100/80 backdrop-blur-md sticky top-0 z-40 border-b border-base-200 px-4 h-16">
                    <div className="navbar-start">
                        <label htmlFor="my-drawer" className="btn btn-ghost btn-circle lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
                        </label>
                        <Link to="/" className="btn btn-ghost text-xl font-black tracking-tighter text-primary lg:flex hidden">
                            LUXE<span className="text-base-content">STORE</span>
                        </Link>
                    </div>

                    <div className="navbar-center">
                        <Link to="/" className="btn btn-ghost text-xl font-black tracking-tighter text-primary lg:hidden flex">
                            LUXE<span className="text-base-content">STORE</span>
                        </Link>
                        <div className="hidden lg:flex join bg-base-200 rounded-full px-2">
                            <input className="input input-ghost join-item focus:bg-transparent w-64 h-10" placeholder="Rechercher..." />
                            <button className="btn btn-ghost btn-sm join-item h-10">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            </button>
                        </div>
                    </div>

                    <div className="navbar-end gap-1">
                        <Link to="/wishlist" className="btn btn-ghost btn-circle tooltip tooltip-bottom" data-tip="Ma liste de souhaits">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-error" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                        </Link>

                        <Link to="/orders" className="btn btn-ghost btn-circle tooltip tooltip-bottom" data-tip="Mes commandes">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01m-.01 4h.01" /></svg>
                        </Link>

                        <Link to="/cart" className="btn btn-ghost btn-circle">
                            <div className="indicator">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                {cartCount > 0 && (
                                    <span className="badge badge-xs badge-primary indicator-item">{cartCount}</span>
                                )}
                            </div>
                        </Link>

                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar ml-1">
                                <div className="w-9 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                    <img src={`https://ui-avatars.com/api/?name=${user?.first_name || 'User'}&background=random`} alt="User" />
                                </div>
                            </div>
                            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-xl bg-base-100 rounded-box w-52 border border-base-200">
                                <li className="menu-title"><span>{isAuthenticated ? `Bonjour, ${user?.first_name || 'Client'}` : 'Mon Compte'}</span></li>
                                {isAuthenticated ? (
                                    <>
                                        <li><Link to="/orders">Historique des commandes</Link></li>
                                        <li><a>Profil</a></li>
                                        <div className="divider my-0"></div>
                                        <li><a onClick={handleLogout} className="text-error">Déconnexion</a></li>
                                    </>
                                ) : (
                                    <>
                                        <li><Link to="/login" className="font-bold text-primary">Se connecter</Link></li>
                                        <li><a>Créer un compte</a></li>
                                    </>
                                )}
                                <div className="divider my-0"></div>
                                <li><Link to="/admin/login" className="text-xs opacity-50 italic">Administration</Link></li>
                            </ul>
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="flex-grow">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="p-6 lg:p-10"
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </main>

                {/* Simple Footer */}
                <footer className="footer footer-center p-4 bg-base-200 text-base-content border-t border-base-300">
                    <aside>
                        <p className="text-xs opacity-50">© 2026 LUXE STORE - Tous droits réservés</p>
                    </aside>
                </footer>
            </div>

            {/* Redesigned Sidebar */}
            <div className="drawer-side z-50">
                <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                <div className="menu p-4 w-72 min-h-full bg-base-200 text-base-content border-r border-base-300 shadow-2xl">
                    <div className="px-4 py-6 mb-2 flex items-center gap-3 border-b border-base-300/50">
                        <div className="bg-primary p-2 rounded-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-content" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                        </div>
                        <span className="text-2xl font-black tracking-tighter italic">LUXESTORE</span>
                    </div>

                    <ul className="space-y-1">
                        <li>
                            <Link to="/" className={`flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-base-300 transition-colors ${location.pathname === '/' ? 'bg-primary text-primary-content font-bold' : ''}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                                Accueil
                            </Link>
                        </li>

                        <li className="menu-title mt-6 mb-2"><span>Catégories</span></li>

                        {categories.map(cat => (
                            <li key={cat.id}>
                                <Link
                                    to={`/category/${cat.id}`}
                                    className={`flex items-center gap-3 py-2 px-4 rounded-xl hover:bg-base-300 transition-colors ${location.pathname === `/category/${cat.id}` ? 'bg-base-300 font-bold' : ''}`}
                                >
                                    <span className="w-2 h-2 rounded-full bg-primary/30"></span>
                                    {cat.name}
                                </Link>
                            </li>
                        ))}

                        <li className="menu-title mt-6 mb-2"><span>Espace Client</span></li>
                        <li>
                            <Link to="/wishlist" className={`flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-base-300 transition-colors ${location.pathname === '/wishlist' ? 'bg-base-300 font-bold' : ''}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-error" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                                Ma Liste de Souhaits
                            </Link>
                        </li>
                        <li>
                            <Link to={isAuthenticated ? "/orders" : "/login"} className={`flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-base-300 transition-colors ${location.pathname === '/orders' ? 'bg-base-300 font-bold' : ''}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                {isAuthenticated ? 'Mon Profil' : 'Se connecter'}
                            </Link>
                        </li>
                        <li>
                            <Link to={isAuthenticated ? "/orders" : "/login"} className={`flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-base-300 transition-colors ${location.pathname.startsWith('/orders') ? 'bg-base-300 font-bold' : ''}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01m-.01 4h.01" /></svg>
                                Mes Commandes
                            </Link>
                        </li>
                    </ul>

                    <div className="mt-auto p-4 bg-primary/5 rounded-2xl border border-primary/10">
                        <p className="text-xs font-bold text-primary mb-1">Besoin d'aide ?</p>
                        <p className="text-[10px] opacity-60 mb-3">Notre service client est disponible 24/7 pour vous accompagner.</p>
                        <button className="btn btn-primary btn-xs btn-block">Contactez-nous</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Template
