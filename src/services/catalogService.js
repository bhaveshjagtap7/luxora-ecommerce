import api from './api';

export const catalogService = {
  getCategories: async () => {
    const res = await api.get('/catalog/categories');
    return res.data;
  },
  createCategory: async (data) => {
    const res = await api.post('/catalog/categories', data);
    return res.data;
  },
  updateCategory: async (id, data) => {
    const res = await api.put(`/catalog/categories/${id}`, data);
    return res.data;
  },
  deleteCategory: async (id) => {
    const res = await api.delete(`/catalog/categories/${id}`);
    return res.data;
  },
  getBrands: async () => {
    const res = await api.get('/catalog/brands');
    return res.data;
  },
  getCollections: async () => {
    const res = await api.get('/catalog/collections');
    return res.data;
  },
};

export default catalogService;
