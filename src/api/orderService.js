import apiClient from './client';

export const saveAddress = async (data) => {
  const response = await apiClient.post('/v1/customer/checkout/save-address', data);
  return response.data;
};

export const saveShipping = async (data) => {
  const response = await apiClient.post('/v1/customer/checkout/save-shipping', data);
  return response.data;
};

export const savePayment = async (data) => {
  const response = await apiClient.post('/v1/customer/checkout/save-payment', data);
  return response.data;
};

export const saveOrder = async () => {
  const response = await apiClient.post('/v1/customer/checkout/save-order');
  return response.data;
};

export const getOrders = async () => {
  const response = await apiClient.get('/v1/customer/orders');
  return response.data;
};
