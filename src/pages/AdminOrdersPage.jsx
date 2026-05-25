import { useEffect, useState } from 'react';
import { getAllOrders } from '../api/orderService';
import { createShipment } from '../api/shipmentService';
import { createInvoice } from '../api/invoiceService';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ItemOrder from '../components/ItemOrder';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [actionLoading, setActionLoading] = useState({});

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getAllOrders();
      // Handle different response formats (data.data or data)
      setOrders(data.data?.data || data.data || data);
      setError(null);
    } catch (err) {
      console.error('Error fetching all orders:', err);
      setError('Impossible de charger les commandes admin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const toggleOrderDetails = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  const handleDeliver = async (order) => {
    try {
      setActionLoading(prev => ({ ...prev, [order.id]: true }));
      
      // Step 1: Create Shipment
      await createShipment(order);
      
      // Step 2: Create Invoice
      await createInvoice(order);
      
      // Refresh orders to see status update
      await fetchOrders();
      alert(`Commande #${order.id} livrée avec succès.`);
    } catch (err) {
      console.error('Error delivering order:', err);
      alert(`Erreur lors de la livraison de la commande #${order.id}.`);
    } finally {
      setActionLoading(prev => ({ ...prev, [order.id]: false }));
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
  };

  const getStatusBadge = (status) => {
    const s = status.toLowerCase();
    if (s.includes('pending') || s.includes('attente')) {
      return <span className="badge badge-warning badge-sm py-3 px-4 font-bold rounded-full">En attente</span>;
    } else if (s.includes('processing') || s.includes('cours')) {
      return <span className="badge badge-info badge-sm py-3 px-4 font-bold rounded-full">En cours</span>;
    } else if (s.includes('shipped') || s.includes('expédié')) {
      return <span className="badge badge-primary badge-sm py-3 px-4 font-bold rounded-full">Expédié</span>;
    } else if (s.includes('completed') || s.includes('livré') || s.includes('success')) {
      return <span className="badge badge-success badge-sm py-3 px-4 font-bold rounded-full">Livré</span>;
    } else if (s.includes('canceled') || s.includes('annulé')) {
      return <span className="badge badge-error badge-sm py-3 px-4 font-bold rounded-full">Annulé</span>;
    }
    return <span className="badge badge-ghost badge-sm py-3 px-4 font-bold rounded-full">{status}</span>;
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <span className="loading loading-ring loading-lg text-primary"></span>
        <p className="text-sm animate-pulse opacity-50 font-medium text-center">Chargement de toutes les commandes client...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center p-8 bg-error/5 rounded-[2.5rem] border border-error/20">
        <div className="bg-error/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-error" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
        <h3 className="text-xl font-bold mb-2">Accès Admin - Erreur</h3>
        <p className="text-base-content/60 mb-6">{error}</p>
        <button onClick={fetchOrders} className="btn btn-error btn-outline rounded-full px-8">Réessayer</button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      {/* Header Section */}
      <section className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-base-200 pb-8">
        <div className="space-y-2">
            <h1 className="text-5xl font-black tracking-tighter uppercase italic">Gestion Commandes</h1>
            <div className="h-1.5 w-32 bg-primary rounded-full"></div>
            <p className="text-base-content/60 max-w-sm pt-2">Interface administrateur pour le suivi et la validation des commandes clients.</p>
        </div>
        <div className="hidden md:flex items-center gap-4 bg-base-200 px-6 py-3 rounded-2xl border border-base-300">
            <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-50">Total Système</p>
                <p className="text-xl font-black">{orders.length}</p>
            </div>
            <div className="h-8 w-[1px] bg-base-300"></div>
            <div className="bg-primary/10 p-2 rounded-xl text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
            </div>
        </div>
      </section>

      {orders.length === 0 ? (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-base-200 rounded-[3rem] p-16 text-center border-2 border-dashed border-base-300"
        >
          <h2 className="text-2xl font-bold mb-2">Aucune commande en base</h2>
          <p className="text-base-content/60 mb-8 max-w-md mx-auto">Le système ne contient actuellement aucune commande client.</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {orders.map((order, index) => (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group bg-base-100 border border-base-200 rounded-[2rem] p-6 lg:p-8 hover:shadow-2xl hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                <div className="flex items-center gap-6">
                    <div className="h-16 w-16 bg-base-200 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-content transition-colors duration-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-xl font-black tracking-tight">#{order.id} - {order.customer_name || `${order.customer_first_name} ${order.customer_last_name}`}</h3>
                            {getStatusBadge(order.status || 'pending')}
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-base-content/60">
                            <span className="flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                {formatDate(order.created_at)}
                            </span>
                            <span className="flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 11m8 4V11" /></svg>
                                {order.items_count || order.items?.length || 0} articles
                            </span>
                            <span className="flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                {order.customer_email}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between w-full lg:w-auto gap-4 border-t lg:border-t-0 pt-6 lg:pt-0 border-base-200">
                    <div className="text-right mr-4">
                        <p className="text-[10px] uppercase tracking-widest font-bold opacity-50 mb-1">Montant</p>
                        <p className="text-2xl font-black text-primary">{formatPrice(order.grand_total)}</p>
                    </div>
                    
                    <div className="flex gap-2">
                        {order.status === 'pending' && (
                            <button 
                                onClick={() => handleDeliver(order)}
                                disabled={actionLoading[order.id]}
                                className={`btn btn-success btn-md rounded-full px-6 italic font-black uppercase ${actionLoading[order.id] ? 'loading' : ''}`}
                            >
                                Livrer
                            </button>
                        )}
                        <button 
                            onClick={() => toggleOrderDetails(order.id)}
                            className={`btn ${expandedOrderId === order.id ? 'btn-primary' : 'btn-neutral'} btn-md rounded-full px-8 transition-colors`}
                        >
                            {expandedOrderId === order.id ? 'Fermer' : 'Détails'}
                        </button>
                    </div>
                </div>
              </div>
              
              <AnimatePresence>
                {expandedOrderId === order.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-8 pt-8 border-t border-base-200 space-y-4">
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="text-lg font-black uppercase italic tracking-tighter">Composition de la commande</h4>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                            {order.items?.map((item) => (
                                <ItemOrder key={item.id} item={item} />
                            ))}
                            {(!order.items || order.items.length === 0) && (
                                <p className="text-center py-4 opacity-50 italic">Aucun détail d'article disponible.</p>
                            )}
                        </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrdersPage;
