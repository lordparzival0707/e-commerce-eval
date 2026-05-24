import apiClient from "./client";

export const createShipment = async (order) => {

    const shipmentData = await orderIntoShipment(order)

    const response = await apiClient.post(`/v1/admin/sales/shipments/${order.id}`, shipmentData);
    return response.data;
}

export const orderIntoShipment = async (order) => {
    const items = {};

    for (const item of order.items) {
        items[item.id] = {
            [1]: item.qty_ordered - item.qty_shipped
        };
    }

    console.log(items)

    return {
        shipment: {
            carrier_title: order.shipping_title,
            track_number: "",
            source: 1,
            total_qty: order.total_qty_ordered,
            items
        }
    };
}