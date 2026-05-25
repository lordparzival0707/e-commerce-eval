import apiClient from './client';

export const getProductsByCategory = async (categoryId) => {
  const response = await apiClient.get('/v1/products', {
    params: { category_id: categoryId }
  });
  return response.data;
};

export const getProductById = async (id) => {
  const response = await apiClient.get(`/v1/products/${id}`);
  return response.data;
};

export const getProductBySku = async (sku) => {
  const response = await apiClient.get(`/v1/admin/catalog/products?sku=${sku}`);
  return response.data;
};
