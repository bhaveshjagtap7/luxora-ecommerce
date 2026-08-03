import api from './api';

export const orderService = {
  createOrder: async (orderData) => {
    const res = await api.post('/orders', orderData);
    return res.data;
  },
  validateCoupon: async (code, amount) => {
    const res = await api.post('/orders/validate-coupon', { code, amount });
    return res.data;
  },
  getMyOrders: async () => {
    const res = await api.get('/orders/my-orders');
    return res.data;
  },
  getOrderById: async (id) => {
    const res = await api.get(`/orders/details/${id}`);
    return res.data;
  },
  createReturnRequest: async (data) => {
    const res = await api.post('/orders/return-request', data);
    return res.data;
  },
  getAllOrders: async (params) => {
    const res = await api.get('/orders/admin/all', { params });
    return res.data;
  },
  updateOrderStatus: async (id, data) => {
    const res = await api.put(`/orders/admin/status/${id}`, data);
    return res.data;
  },
};

export default orderService;
