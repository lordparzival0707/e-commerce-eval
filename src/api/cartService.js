import apiClient from './client';

export const getCart = async () => {
  const response = await apiClient.get('/v1/customer/cart');
  return response.data;
};

export const addToCart = async (productId, quantity = 1) => {
  const response = await apiClient.post(`/v1/customer/cart/add/${productId}`, {
    product_id: productId,
    is_buy_now: 0,
    quantity: quantity
  });
  return response.data;
};

export const updateCart = async (data) => {
  // Bagisto usually expects an array of quantities indexed by cart item ID
  const response = await apiClient.put('/v1/customer/cart/update', data);
  return response.data;
};

export const removeFromCart = async (cartItemId) => {
  const response = await apiClient.delete(`/v1/customer/cart/remove/${cartItemId}`);
  return response.data;
};
