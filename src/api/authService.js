import apiClient from './client';

/**
 * Service d'authentification pour le backoffice
 */
export const adminLogin = async (email, password) => {
    try {
        const response = await apiClient.post('/v1/admin/login', {
            email,
            password,
            device_name: "web"
        });
        
        // Si la connexion réussit, on stocke le token et les infos admin
        if (response.data?.token || response.data?.data?.token) {
            const token = response.data.token || response.data.data.token;
            localStorage.setItem('admin_token', token);
            localStorage.setItem('admin_user', JSON.stringify(response.data.data?.user || response.data.user));
            
            // On peut aussi mettre à jour le token par défaut de l'apiClient
            apiClient.defaults.headers.Authorization = `Bearer ${token}`;
        }
        
        return response.data;
    } catch (error) {
        console.error('Erreur lors de la connexion admin:', error);
        throw error;
    }
};

/**
 * Déconnexion de l'administrateur
 */
export const adminLogout = async () => {
    try {
        // Optionnel: appeler l'endpoint de logout si Bagisto en propose un
        // await apiClient.post('/v1/admin/logout');
    } finally {
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        delete apiClient.defaults.headers.Authorization;
    }
};

/**
 * Vérifie si un administrateur est connecté
 */
export const isAdminAuthenticated = () => {
    return !!localStorage.getItem('admin_token');
};
