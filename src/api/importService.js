import apiClient from './client';
import Papa from 'papaparse';
import { getOrCreateCategory } from './categoryService';
import { csvToObjects } from '../util/csvToObjects';
import { addOrder } from './orderService';
import { getProductBySku } from './productService';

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
    console.log(products);
    const responses = [];

    try {
        for (const product of products) {

            console.log(product.name);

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
            const category = await getOrCreateCategory(product.Categorie);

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
                    price: parseFloat(product.prix_vente.replace(",", ".").replace(/\?/g, "")),
                    cost: parseFloat(product.prix_achat.replace(",", ".").replace(/\?/g, "")),
                    special_price: parseFloat(product.prix_promo.replace(",", ".").replace(/\?/g, "")),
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
    const users = [];

    try {
        for (const customer of customers) {
            const { data } = await apiClient.post('/v1/customer/register', {
                first_name: customer.nom,
                last_name: customer.prenom,
                email: customer.email,
                password: customer.pwd,
                password_confirmation: customer.pwd,
            });

            users.push({ email: customer.email, password: customer.pwd })
            responses.push(data);
        }
        localStorage.setItem("users", JSON.stringify(users));
        return responses;
    } catch (error) {
        throw error;
    }
};

/* =========================
   ORDERS
========================= */

export const importOrders = async (file) => {

    const orders = await parseCSV(file);
    console.log(orders)

    try {

        for (const order of orders) {

            const email = order.client;
            const productCard = csvToObjects(order.achat)

            const trueProductCard = [];

            for (const pc of productCard) {
                const product = await getProductBySku(pc.sku);
                trueProductCard.push({
                    id: product.data[0].id,
                    qty: pc.qty
                })
            }

            await addOrder(email, trueProductCard, order.status, order.date, order.heure);

            console.log(`${email}`)
            console.log(trueProductCard);
        }

    } catch (error) {
        throw error;
    }

};