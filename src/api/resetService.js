import apiClient from './client';
import axios from 'axios';

/**
 * Service de réinitialisation globale des données de test
 */
export const performGlobalReset = async () => {
    try {
        // 1. Réinitialisation des commandes (localhost:3000)
        // On utilise l'URL absolue pour outrepasser le baseURL "/api" tout en profitant de l'intercepteur si possible
        // Note: l'intercepteur d'apiClient s'applique même sur les URLs absolues
        await apiClient.post('http://localhost:3000/reset-orders');
        console.log('Commandes réinitialisées');

        // 2. Réinitialisation des clients (localhost:8000)
        const customersResponse = await apiClient.get('/v1/admin/customers');
        const customerData = customersResponse.data.data || customersResponse.data;
        const customerIds = (Array.isArray(customerData) ? customerData : (customerData.data || [])).map(c => c.id);

        if (customerIds.length > 0) {
            await apiClient.post('/v1/admin/customers/mass-destroy', {
                indices: customerIds
            });
            console.log(`${customerIds.length} clients supprimés`);
        }

        // 3. Réinitialisation des produits (localhost:8000)

        await apiClient.post('http://localhost:3000/reset-products');
        console.log('Produits réinitialisées');


        // 3. Réinitialisation des categories (localhost:8000)

        await apiClient.post('http://localhost:3000/reset-categories');
        console.log('Categories réinitialisées');

        // while (true) {

        //     const productsResponse = await apiClient.get('/v1/admin/catalog/products');
        //     const productData = productsResponse.data.data || productsResponse.data;
        //     // Bagisto structure peut varier, on essaie de trouver le tableau de produits
        //     const products = Array.isArray(productData) ? productData : (productData.data || []);
        //     const productIds = products.map(p => p.id);


        //     if (productIds.length > 0) {
        //         await apiClient.post('/v1/admin/catalog/products/mass-destroy', {
        //             indices: productIds
        //         });
        //         console.log(`${productIds.length} produits supprimés`);
        //     } else {
        //         break;
        //     }

        // }

        return { success: true, message: 'Réinitialisation terminée avec succès.' };

    } catch (error) {
        console.error('Erreur lors de la réinitialisation globale:', error);
        throw error;
    }
};
