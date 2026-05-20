import apiClient from './client';
import Papa from 'papaparse';
import { getOrCreateCategory } from './categoryService';

/* =========================
   UTILS
========================= */

const parseCSV = (file) =>
    new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => resolve(results.data),
            error: reject,
        });
    });

const safeNumber = (value, fallback = 0) =>
    value === undefined || value === null || value === ''
        ? fallback
        : Number(value);

/* =========================
   PRODUCTS
========================= */

export const importProducts = async (file) => {
    const products = await parseCSV(file);
    const responses = [];

    try {
        for (const product of products) {
            // 1. CREATE PRODUCT
            const { data: createdProduct } = await apiClient.post(
                '/v1/admin/catalog/products',
                {
                    type: product.type || 'simple',
                    attribute_family_id: safeNumber(product.attribute_family_id, 1),
                    sku: product.sku,
                }
            );

            const productId = createdProduct.data.id;

            // 2. CATEGORY
            const category = await getOrCreateCategory(product.categorie);

            // 3. UPDATE PRODUCT (details + stock + pricing)
            await apiClient.post(
                `/v1/admin/catalog/products/${productId}`,
                {
                    _method: 'put',

                    sku: product.sku,
                    name: product.name,
                    url_key:
                        product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') +
                        '-' +
                        product.sku,

                    short_description: 'blabla',
                    description: 'blabla',
                    weight: 2,

                    inventories: {
                        1: safeNumber(product.stock_initial),
                    },

                    categories: [Number(category.id)],

                    status: safeNumber(product.status, 1),
                    price: safeNumber(product.prix_vente),
                    cost: safeNumber(product.prix_achat),
                    special_price: safeNumber(product.prix_promo),
                    visible_individually: 1,
                }
            );

            responses.push(createdProduct.data);
        }

        return responses;
    } catch (error) {
        throw error;
    }
};

/* =========================
   CUSTOMERS
========================= */

export const importCustomers = async (file) => {
    const customers = await parseCSV(file);
    const responses = [];

    try {
        for (const customer of customers) {
            const { data } = await apiClient.post('/v1/customer/register', {
                first_name: customer.nom,
                last_name: customer.prenom,
                email: customer.email,
                password: customer.pwd,
                password_confirmation: customer.pwd,
            });

            responses.push(data);
        }

        return responses;
    } catch (error) {
        throw error;
    }
};

/* =========================
   ORDERS
========================= */

export const importOrders = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const { data } = await apiClient.post(
        '/v1/admin/sales/orders',
        formData,
        {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        }
    );

    return data;
};