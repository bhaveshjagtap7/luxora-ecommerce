import api from './api';

export const productService = {
  getProducts: async (params = {}) => {
    const res = await api.get('/products', { params });
    return res.data;
  },
  getProductBySlug: async (slug) => {
    const res = await api.get(`/products/${slug}`);
    return res.data;
  },
  createProduct: async (data) => {
    const res = await api.post('/products', data);
    return res.data;
  },
  updateProduct: async (id, data) => {
    const res = await api.put(`/products/${id}`, data);
    return res.data;
  },
  deleteProduct: async (id) => {
    const res = await api.delete(`/products/${id}`);
    return res.data;
  },
  addReview: async (productId, data) => {
    const res = await api.post(`/products/${productId}/reviews`, data);
    return res.data;
  },
  addQuestion: async (productId, data) => {
    const res = await api.post(`/products/${productId}/questions`, data);
    return res.data;
  },
};

export default productService;
