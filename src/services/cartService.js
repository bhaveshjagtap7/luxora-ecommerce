import api from './api';

export const cartService = {
  getCart: async () => {
    const res = await api.get('/cart');
    return res.data;
  },
  addToCart: async (data) => {
    const res = await api.post('/cart', data);
    return res.data;
  },
  updateQuantity: async (id, quantity) => {
    const res = await api.put(`/cart/${id}`, { quantity });
    return res.data;
  },
  removeFromCart: async (id) => {
    const res = await api.delete(`/cart/${id}`);
    return res.data;
  },
  clearCart: async () => {
    const res = await api.delete('/cart');
    return res.data;
  },
};

export default cartService;
