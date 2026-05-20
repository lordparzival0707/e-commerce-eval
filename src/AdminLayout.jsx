import { Link, Outlet, useLocation, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion";
import { adminLogout } from "./api/authService";

function AdminLayout() {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        adminLogout();
        navigate('/admin/login');
    };

    const menuItems = [
        { path: "/admin", label: "Tableau de bord", icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
        )},
        { path: "/admin/products", label: "Produits", icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
        )},
        { path: "/admin/categories", label: "Catégories", icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
        )},
        { path: "/admin/orders", label: "Commandes", icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01m-.01 4h.01" /></svg>
        )},
        { path: "/admin/import", label: "Importation", icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
        )},
    ];

    return (
        <div className="drawer lg:drawer-open min-h-screen bg-base-200 font-sans">
            <input id="admin-drawer" type="checkbox" className="drawer-toggle" />
            
            <div className="drawer-content flex flex-col">
                {/* Admin Navbar */}
                <header className="navbar bg-base-100 border-b border-base-300 px-4 h-16">
                    <div className="navbar-start">
                        <label htmlFor="admin-drawer" className="btn btn-ghost btn-circle lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
                        </label>
                        <div className="flex flex-col lg:ml-4">
                            <span className="text-xs font-bold text-primary uppercase tracking-widest">Backoffice</span>
                            <span className="text-lg font-black leading-none">Administration</span>
                        </div>
                    </div>

                    <div className="navbar-end gap-2">
                        <Link to="/" className="btn btn-ghost btn-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                            Voir le site
                        </Link>
                        
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar border-2 border-primary/20">
                                <div className="w-8 rounded-full">
                                    <img src="https://ui-avatars.com/api/?name=Admin&background=0D6EFD&color=fff" alt="Admin" />
                                </div>
                            </div>
                            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-xl bg-base-100 rounded-box w-52 border border-base-200">
                                <li className="menu-title"><span>Administrateur</span></li>
                                <li><a>Profil</a></li>
                                <li><a>Paramètres</a></li>
                                <div className="divider my-0"></div>
                                <li><a className="text-error" onClick={handleLogout} style={{ cursor: 'pointer' }}>Déconnexion</a></li>
                            </ul>
                        </div>
                    </div>
                </header>

                {/* Admin Main Content Area */}
                <main className="flex-grow p-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>

            {/* Admin Sidebar */}
            <div className="drawer-side z-50">
                <label htmlFor="admin-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                <div className="menu p-4 w-64 min-h-full bg-base-100 text-base-content border-r border-base-300">
                    <div className="px-4 py-8 mb-4">
                        <Link to="/admin" className="flex items-center gap-3">
                            <div className="bg-primary p-2 rounded-lg shadow-lg shadow-primary/20">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-content" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                            <span className="text-xl font-black tracking-tight">ADMIN<span className="text-primary">PANEL</span></span>
                        </Link>
                    </div>
                    
                    <ul className="space-y-1">
                        <li className="menu-title px-4 mb-2 opacity-50 text-[10px] uppercase tracking-widest font-bold">Menu Principal</li>
                        {menuItems.map((item) => (
                            <li key={item.path}>
                                <Link 
                                    to={item.path} 
                                    className={`flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-200 ${location.pathname === item.path ? 'bg-primary text-primary-content shadow-lg shadow-primary/30 font-bold' : 'hover:bg-base-200'}`}
                                >
                                    {item.icon}
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-auto p-4">
                        <div className="bg-base-200 rounded-2xl p-4 border border-base-300">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="avatar online placeholder">
                                    <div className="bg-neutral text-neutral-content rounded-full w-8">
                                        <span className="text-xs">AD</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs font-bold leading-none">Admin User</p>
                                    <p className="text-[10px] opacity-50">admin@luxestore.com</p>
                                </div>
                            </div>
                            <button onClick={handleLogout} className="btn btn-error btn-xs btn-block">Déconnexion</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminLayout;
