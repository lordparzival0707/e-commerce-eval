import apiClient from './client';
import Papa from 'papaparse';
import JSZip from 'jszip';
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

                    // required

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

                    // not required

                    inventories: {
                        1: safeNumber(product.stock_initial),
                    },

                    categories: [Number(category.id)],

                    status: safeNumber(product.status, 1),
                    price: parseFloat(product.prix_vente.replace(",", ".").replace(/\?/g, "")),
                    cost: parseFloat(product.prix_achat.replace(",", ".").replace(/\?/g, "")),
                    special_price: parseFloat(product.prix_promo.replace(",", ".").replace(/\?/g, "")),
                    visible_individually: 1,
                    manage_stock: 1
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

/* =========================
   IMAGES
========================= */

const updateProductWithImage = async (product, imageFile) => {
    try {
        const formData = new FormData();

        // required
        formData.append('_method', 'put');
        formData.append('sku', product.sku);
        formData.append('name', product.name);
        formData.append('url_key',
            product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') +
            '-' +
            product.sku
        );
        formData.append('short_description', 'blabla');
        formData.append('description', 'blabla');
        formData.append('weight', 2);

        // not required
        formData.append('inventories[1]', product.inventories[0].qty);
        formData.append('categories[]', product.categories[0].id);
        formData.append('status', 1);
        formData.append('price', product.price);
        // formData.append('cost', product.cost);

        if (product.special_price) {
            formData.append('special_price', product.special_price);
        }

        formData.append('visible_individually', 1);
        formData.append('manage_stock', 1);

        // image
        formData.append('images[files][]', imageFile);

        // Log du FormData avant envoi
        console.log('--- FormData envoyé ---');
        for (let [key, value] of formData.entries()) {
            console.log(key, value);
        }

        const { data } = await apiClient.post(
            `/v1/admin/catalog/products/${product.id}`,
            formData
        );

        console.log('--- Réponse API ---', data);
        return data;
    } catch (error) {
        console.error('Erreur détails:', error.response?.data);
        throw error;
    }
};

export const importImages = async (file) => {
    const responses = [];
    const fileNameLower = file.name.toLowerCase();

    if (fileNameLower.endsWith('.zip')) {
        const zip = await JSZip.loadAsync(file);
        for (const [filename, fileEntry] of Object.entries(zip.files)) {
            const isImage = /\.(png|jpe?g)$/i.test(filename);
            if (fileEntry.dir || !isImage) continue;

            // Correction: extraire le nom du fichier sans le chemin
            const baseName = filename.split('/').pop();
            const sku = baseName.split('.').slice(0, -1).join('.');
            console.log(sku)

            try {
                const productResponse = await getProductBySku(sku);
                console.log(productResponse)
                const product = productResponse.data[0];

                if (product) {
                    const imageBlob = await fileEntry.async('blob');
                    const extension = baseName.split('.').pop().toLowerCase();
                    const mimeType = extension === 'png' ? 'image/png' : 'image/jpeg';
                    const imageFile = new File([imageBlob], baseName, { type: mimeType });

                    console.log(imageFile)

                    const data = await updateProductWithImage(product, imageFile);
                    responses.push(data);
                }
            } catch (error) {
                console.error(`Erreur pour le SKU ${sku}:`, error);
            }
        }
    } else if (/\.(png|jpe?g)$/i.test(fileNameLower)) {
        const baseName = file.name.split('/').pop().split('\\').pop();
        const sku = baseName.split('.').slice(0, -1).join('.');
        try {
            const productResponse = await getProductBySku(sku);
            const product = productResponse.data[0];

            if (product) {
                const data = await updateProductWithImage(product, file);
                responses.push(data);
            } else {
                throw new Error(`Produit non trouvé pour le SKU: ${sku}`);
            }
        } catch (error) {
            console.error(`Erreur pour le SKU ${sku}:`, error);
            throw error;
        }
    }

    return responses;
};