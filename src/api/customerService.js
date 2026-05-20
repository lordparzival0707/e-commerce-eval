import apiClient from './client';

/**
 * Service d'authentification pour les clients
 */
export const login = async (email, password, device_name = 'web') => {
    try {
        const response = await apiClient.post('/v1/customer/login', {
            email,
            password,
            device_name
        });

        // Si la connexion réussit, on stocke le token et les infos client
        if (response.data?.token || response.data?.data?.token) {
            const token = response.data.token || response.data.data.token;
            localStorage.setItem('token', token);
            localStorage.setItem('customer_user', JSON.stringify(response.data.data));
            localStorage.setItem('customer_password', password);

            // On met à jour le token par défaut de l'apiClient (si nécessaire, car l'intercepteur le gère déjà)
            apiClient.defaults.headers.Authorization = `Bearer ${token}`;
        }

        return response.data;
    } catch (error) {
        console.error('Erreur lors de la connexion client:', error);
        throw error;
    }
};

/**
 * Déconnexion du client
 */
export const logout = async () => {
    try {
        await apiClient.post('/v1/customer/logout');
    } catch (error) {
        console.error('Erreur lors de la déconnexion client:', error);
    } finally {
        localStorage.removeItem('token');
        localStorage.removeItem('customer_user');
        localStorage.removeItem('customer_password');
        delete apiClient.defaults.headers.Authorization;
    }
};

/**
 * Vérifie si un client est connecté
 */
export const isCustomerAuthenticated = () => {
    console.log(!!localStorage.getItem('token'))
    return !!localStorage.getItem('token');
};
