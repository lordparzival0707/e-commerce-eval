import apiClient from './client';
import { login, logout } from './customerService'
import { addToCart, removeFromCart } from './cartService';
import { createShipment } from './shipmentService';
import { createInvoice } from './invoiceService';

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
  const response = await apiClient.get('/v1/customer/orders?pagination=0');
  return response.data;
};

export const getAllOrders = async () => {
  const response = await apiClient.get('/v1/admin/sales/orders?pagination=0');
  return response.data;
};

export const updateTimeOrder = async (orderId, date, heure) => {
  await apiClient.post(`http://localhost:3000/update-time-order/${orderId}`, {
    date,
    heure
  })
  console.log("Date et heure mis a jour")
}

export const addOrder = async (userEmail, productCard, status, date, heure) => {

  try {

    // 1 - Login

    const users = JSON.parse(localStorage.getItem("users"));
    const user = users.find(u => u.email === userEmail);

    const userData = await login(user.email, user.password);

    // 2 - Ajouter produits au panier

    for (const pc of productCard) {
      await addToCart(pc.id, pc.qty);
    }

    // 3 - saveAddress

    const customerUser = JSON.parse(localStorage.getItem("customer_user"));

    const addressData = {
      first_name: customerUser.first_name,
      last_name: customerUser.last_name,
      email: customerUser.email,
      address: ["Lot 2n"],
      city: "Paris",
      state: "Idf",
      country: "FR",
      postcode: "75008",
      phone: '0000000000',
      save_as_address: false
    };

    await saveAddress({
      billing: { ...addressData, use_for_shipping: true },
      shipping: { ...addressData }
    });


    // 4 - saveShipping and payment

    await saveShipping({ shipping_method: 'free_free' });
    await savePayment({ payment: { method: 'cashondelivery' } });

    // 5 - saveOrder

    const orderResponse = await saveOrder();

    console.log(orderResponse)

    // 6 - logout

    await logout()

    // 7 - paiement et facture

    const orderId = orderResponse.data.order.id;

    await updateTimeOrder(orderId, date, heure);

    if (status === "completed") {

      await createShipment(orderResponse.data.order);
      await createInvoice(orderResponse.data.order);

    }

  } catch (error) {

    throw error;

  } finally {

    if (localStorage.getItem('token')) {
      await logout();
    }

  }

}
