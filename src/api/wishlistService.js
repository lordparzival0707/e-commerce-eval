import apiClient from './client';

export const addProductToWishlist = async (productId) => {
  const response = await apiClient.post(`/v1/customer/wishlist/${productId}`);
  return response.data;
};

export const getWishlist = async () => {
  const response = await apiClient.get('/v1/customer/wishlist');
  return response.data;
};

export const removeFromWishlist = async (productId) => {
  const response = await apiClient.post(`/v1/customer/wishlist/${productId}`);
  return response.data;
};
