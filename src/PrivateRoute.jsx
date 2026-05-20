import { Navigate, Outlet } from 'react-router-dom';

/**
 * Composant de protection des routes d'administration
 */
const PrivateRoute = () => {
    const isAuthenticated = !!localStorage.getItem('admin_token');

    // Si l'utilisateur n'est pas authentifié, on redirige vers la page de login admin
    if (!isAuthenticated) {
        return <Navigate to="/admin/login" replace />;
    }

    // Si authentifié, on affiche le contenu de la route (le layout admin ou la page)
    return <Outlet />;
};

export default PrivateRoute;
