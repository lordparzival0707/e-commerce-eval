import apiClient from "./client";

export const createInvoice = async (order) => {

    const invoiceData = await orderIntoInvoice(order);

    const response = await apiClient.post(`/v1/admin/sales/invoices/${order.id}`, invoiceData);
    return response.data;
}

export const orderIntoInvoice = async (order) => {
    const items = {};

    for (const item of order.items) {
        items[item.id] = item.qty_ordered;
    }

    return {
        invoice: {
            items
        },
        can_create_transaction: 1
    };
}