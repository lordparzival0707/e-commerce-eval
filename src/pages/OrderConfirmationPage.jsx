import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const OrderConfirmationPage = () => {
  const { id } = useParams();

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-12">
      {/* Celebration Icon */}
      <motion.div 
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="flex justify-center"
      >
        <div className="relative">
            <div className="absolute inset-0 bg-success/20 blur-3xl rounded-full scale-150 animate-pulse"></div>
            <div className="bg-success text-success-content p-8 rounded-[2.5rem] shadow-2xl shadow-success/40 relative z-10 border-4 border-white/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
        </div>
      </motion.div>

      {/* Success Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        <h1 className="text-5xl lg:text-7xl font-black tracking-tighter italic uppercase">
            Achat <span className="text-primary not-italic">Confirmé</span>
        </h1>
        <p className="text-lg lg:text-xl opacity-50 italic max-w-lg mx-auto">
            Votre commande a été enregistrée avec le plus grand soin. Notre équipe prépare votre colis pour une expédition prioritaire.
        </p>
      </motion.div>
      
      {/* Order Ticket Display */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="max-w-sm mx-auto relative group"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-primary blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="bg-base-200 p-10 rounded-[3rem] border border-base-300 shadow-xl relative overflow-hidden">
            {/* Decorative dots for ticket effect */}
            <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-base-100 rounded-full border border-base-300 shadow-inner"></div>
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-base-100 rounded-full border border-base-300 shadow-inner"></div>
            
            <p className="text-[10px] uppercase tracking-[0.3em] font-black opacity-30 mb-2">Identification Commande</p>
            <p className="text-4xl font-black tracking-tighter text-primary">#{id || 'N/A'}</p>
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
      >
        <Link 
            to="/orders" 
            className="btn btn-ghost btn-lg rounded-full px-12 uppercase italic font-black tracking-widest text-sm hover:bg-base-200"
        >
          Historique
        </Link>
        <Link 
            to="/" 
            className="btn btn-primary btn-lg rounded-full px-12 shadow-2xl shadow-primary/30 uppercase italic font-black tracking-widest text-sm h-16"
        >
          Continuer le shopping
        </Link>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-30 max-w-xs mx-auto"
      >
        <p>Un récapitulatif détaillé a été envoyé à votre adresse e-mail. Merci de votre confiance.</p>
      </motion.div>
    </div>
  );
};

export default OrderConfirmationPage;
