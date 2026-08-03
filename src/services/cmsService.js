import api from './api';

export const cmsService = {
  getPublicCMSData: async () => {
    const res = await api.get('/cms/public');
    return res.data;
  },
  getBanners: async () => {
    const res = await api.get('/cms/banners');
    return res.data;
  },
  createBanner: async (data) => {
    const res = await api.post('/cms/banners', data);
    return res.data;
  },
  updateBanner: async (id, data) => {
    const res = await api.put(`/cms/banners/${id}`, data);
    return res.data;
  },
  deleteBanner: async (id) => {
    const res = await api.delete(`/cms/banners/${id}`);
    return res.data;
  },
  getBlogs: async () => {
    const res = await api.get('/cms/blogs');
    return res.data;
  },
  createBlog: async (data) => {
    const res = await api.post('/cms/blogs', data);
    return res.data;
  },
  deleteBlog: async (id) => {
    const res = await api.delete(`/cms/blogs/${id}`);
    return res.data;
  },
};

export default cmsService;
