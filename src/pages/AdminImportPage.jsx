import React from 'react';
import { motion } from 'framer-motion';
import FileUploadZone from '../components/FileUploadZone';
import { importProducts, importCustomers, importOrders, importImages } from '../api/importService';

const AdminImportPage = () => {
    const importConfigs = [
        {
            label: "Produits",
            description: "Catalogue, prix et stocks",
            acceptedTypes: ".csv",
            onUpload: importProducts,
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            )
        },
        {
            label: "Clients",
            description: "Profils et adresses",
            acceptedTypes: ".csv",
            onUpload: importCustomers,
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            )
        },
        {
            label: "Commandes",
            description: "Historique et transactions",
            acceptedTypes: ".csv",
            onUpload: importOrders,
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
            )
        },
        {
            label: "Images",
            description: "Fichier ZIP ou image individuelle (.jpg, .png)",
            acceptedTypes: ".zip,.png,.jpg,.jpeg",
            onUpload: importImages,
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            )
        }
    ];

    return (
        <div className="space-y-12 pb-10">
            {/* Header / Hero Section for Admin */}
            <section className="relative overflow-hidden rounded-[3rem] bg-neutral text-neutral-content p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                    <img 
                        src="https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?q=80&w=2070&auto=format&fit=crop" 
                        alt="Data Management" 
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-neutral via-neutral/90 to-transparent z-1"></div>
                
                <div className="relative z-10 space-y-4 max-w-xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="badge badge-primary border-none py-3 px-4 rounded-full font-bold mb-4 uppercase tracking-widest text-[10px]">Outils de Données</span>
                        <h1 className="text-4xl lg:text-5xl font-black tracking-tighter leading-tight mb-4 uppercase italic">
                            Importation <br /> de <span className="text-primary italic">Données</span>
                        </h1>
                        <p className="text-sm opacity-70 max-w-md leading-relaxed">
                            Mettez à jour massivement votre boutique en important des fichiers CSV ou ZIP. 
                            Garantissez l'intégrité de votre catalogue avec nos outils de synchronisation avancés.
                        </p>
                    </motion.div>
                </div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="relative z-10 hidden lg:block"
                >
                    <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <span className="font-bold text-xs uppercase tracking-widest">Conseil Pro</span>
                        </div>
                        <p className="text-[11px] opacity-80 leading-relaxed max-w-[200px]">
                            Utilisez le format CSV standard (UTF-8) pour les données, et un ZIP compressé pour les images.
                        </p>
                    </div>
                </motion.div>
            </section>

            {/* Import Zones Section */}
            <section className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-black tracking-tight uppercase italic">Canaux d'importation</h2>
                        <div className="h-1.5 w-20 bg-primary rounded-full"></div>
                        <p className="text-xs text-base-content/50 pt-2 uppercase tracking-widest font-bold">Sélectionnez le type de données à synchroniser</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
                    {importConfigs.map((config, index) => (
                        <motion.div
                            key={config.label}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15 + 0.5 }}
                        >
                            <FileUploadZone {...config} />
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Help / Footer Section */}
            <section className="bg-base-200 rounded-[3rem] p-10 flex flex-wrap justify-center gap-8 lg:gap-16 border border-base-300">
                <div className="flex items-center gap-4 max-w-xs">
                    <div className="h-10 w-10 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    <div>
                        <p className="font-bold uppercase text-[10px] tracking-widest">Format CSV</p>
                        <p className="text-[10px] opacity-50">Télécharger le template type</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 max-w-xs">
                    <div className="h-10 w-10 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div>
                        <p className="font-bold uppercase text-[10px] tracking-widest">Documentation</p>
                        <p className="text-[10px] opacity-50">Guide d'importation avancée</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 max-w-xs">
                    <div className="h-10 w-10 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <div>
                        <p className="font-bold uppercase text-[10px] tracking-widest">Sécurité</p>
                        <p className="text-[10px] opacity-50">Données chiffrées en transit</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AdminImportPage;
